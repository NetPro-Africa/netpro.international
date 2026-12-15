// Runs after `vite build`. Writes, next to the app:
//
// - one HTML file per page (dist/contact/index.html ...) with that page's own
//   title, description, canonical and social tags, and the page itself
//   rendered inside <div id="root">, so search engines and link previews get
//   the full page without running JavaScript;
// - robots.txt, sitemap.xml, 404.html and the Apache .htaccess.
//
// Tags and pages come from the app's own code (src/entry-prerender.tsx),
// loaded through Vite, so the static HTML and the running app never disagree.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { createServer } from 'vite'

const distDir = path.resolve('dist')

const vite = await createServer({
  mode: 'production',
  logLevel: 'warn',
  appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true, include: [] },
  ssr: { noExternal: ['gsap'] },
})
const app = await vite.ssrLoadModule('/src/entry-prerender.tsx')

const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')

/** The router's head() shape as tags. `data-prerender` lets the app remove
 * them on start-up and render its own (src/main.tsx). */
function renderHead({ meta = [], links = [] }) {
  const tags = []
  for (const item of meta) {
    if ('title' in item) {
      tags.push(`<title data-prerender>${escapeHtml(item.title)}</title>`)
      continue
    }
    const attrs = Object.entries(item)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')
    tags.push(`<meta data-prerender ${attrs} />`)
  }
  for (const link of links) {
    tags.push(`<link data-prerender rel="${escapeHtml(link.rel)}" href="${escapeHtml(link.href)}" />`)
  }
  return tags.join('\n    ')
}

/** The built index.html without its placeholder (home page) tags, or the
 * tags and page this script wrote into it on an earlier run. */
const shellHtml = (await readFile(path.join(distDir, 'index.html'), 'utf8'))
  .replace(/\s*<title\s+data-prerender[\s\S]*?<\/title>/g, '')
  .replace(/\s*<(meta|link)\s+data-prerender[\s\S]*?\/>/g, '')
  .replace(/<div id="root"[^>]*>[\s\S]*<\/div>(\s*<\/body>)/, '<div id="root"></div>$1')

const withHead = (head, extra = '') =>
  shellHtml.replace('</head>', `    ${renderHead(head)}${extra ? `\n    ${extra}` : ''}\n  </head>`)

const pages = Object.values(app.pageSeo)
let rendered = 0

for (const page of pages) {
  let html = withHead(app.routeHead(page))
  try {
    const { head, body } = await app.renderPage(page.path)
    html = html
      .replace('</head>', head ? `    ${head}\n  </head>` : '</head>')
      .replace(
        '<div id="root"></div>',
        `<div id="root" data-path="${escapeHtml(page.path)}">${body}</div>`,
      )
    rendered += 1
  } catch (error) {
    // Still ship the page with its own tags; it renders in the browser.
    console.warn(`! Could not render ${page.path} to HTML (${error.message}); it loads client-side.`)
  }
  const dir = path.join(distDir, ...page.path.split('/').filter(Boolean))
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
}
await vite.close()

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((page) => `  <url><loc>${escapeHtml(app.canonicalUrl(page.path))}</loc></url>`).join('\n')}
</urlset>
`

const robots = `User-agent: *
Allow: /

Sitemap: ${app.siteOrigin}/sitemap.xml
`

const notFound = withHead({
  meta: [{ title: 'Page not found | NetPro International' }, { name: 'robots', content: 'noindex' }],
})

const host = new URL(app.siteOrigin).host
const hostPattern = host.replaceAll('.', '\\.')

const htaccess = `# Written by scripts/prerender.mjs. Edit that file, not this one.

Options -Indexes -MultiViews
DirectoryIndex index.html

# Pages live in folders (contact/index.html) but their address has no
# trailing slash. Without this Apache would 301 /contact to /contact/, away
# from the canonical address.
DirectorySlash Off

# Unknown addresses get a real 404, not a copy of the home page.
ErrorDocument 404 /404.html

<IfModule mod_rewrite.c>
  RewriteEngine On

  # One address per page: https, no www.
  RewriteCond %{HTTP_HOST} ^(?:www\\.)?${hostPattern}$ [NC]
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]

  RewriteCond %{HTTP_HOST} ^www\\.${hostPattern}$ [NC]
  RewriteRule ^ https://${host}%{REQUEST_URI} [R=301,L]

  # /contact/ -> /contact (the canonical form).
  RewriteCond %{REQUEST_URI} ^(.+)/$
  RewriteRule ^ %1 [R=301,L]

  # Pre-rendered pages.
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.+)$ $1/index.html [L]
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/css text/xml
  AddOutputFilterByType DEFLATE text/javascript application/javascript
  AddOutputFilterByType DEFLATE application/json application/xml image/svg+xml
</IfModule>

<IfModule mod_headers.c>
  # Hashed file names: safe to cache for a year.
  <FilesMatch "\\.(?:js|css|woff2?)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
  # HTML must always be fresh, or visitors keep loading the previous deploy.
  <FilesMatch "\\.html$">
    Header set Cache-Control "no-cache"
  </FilesMatch>
</IfModule>
`

await Promise.all([
  writeFile(path.join(distDir, 'sitemap.xml'), sitemap),
  writeFile(path.join(distDir, 'robots.txt'), robots),
  writeFile(path.join(distDir, '404.html'), notFound),
  writeFile(path.join(distDir, '.htaccess'), htaccess),
])

console.log(`Pre-rendered ${rendered} of ${pages.length} pages for ${app.siteOrigin}.`)
