/**
 * Per-page search and link-preview tags. Used by each route's head() in the
 * browser and by scripts/prerender.mjs, which writes them into each page's
 * HTML at build time, so the two never disagree.
 */

export const siteOrigin = 'https://netpro.international'
export const siteName = 'NetPro International'
const ogImage = `${siteOrigin}/logo.png`

export type PageSeo = {
  path: string
  title: string
  description: string
  keywords: string
}

const africaKeywords =
  'technology infrastructure Africa, security services Africa, surveillance services Africa, local support base Africa, strategic partners Africa'

export const pageSeo = {
  home: {
    path: '/',
    title: 'NetPro International LLC, TX, USA | AI Healthcare Software',
    description:
      'AI-driven healthcare software and business transformation from Texas, plus technology infrastructure, security, surveillance services and support across Africa.',
    keywords: `NetPro International, AI healthcare software, home health software, hospice software, healthcare consultancy Texas, ${africaKeywords}`,
  },
  company: {
    path: '/company',
    title: 'Company | NetPro International LLC',
    description:
      'Texas-based healthcare technology, training and consultancy company, and a local support base in Africa for strategic partners worldwide.',
    keywords: `NetPro International company, healthcare technology Texas, healthcare consultancy, ${africaKeywords}, engineering, ICT, logistics and supply chain management Africa`,
  },
  services: {
    path: '/services',
    title: 'Services | NetPro International LLC',
    description:
      'Dolfin Health Apps plus training and consulting in healthcare management, quality assurance and AI in healthcare service delivery.',
    keywords:
      'healthcare consulting, healthcare quality assurance, AI in healthcare training, healthcare management consultancy Texas',
  },
  products: {
    path: '/products',
    title: 'Dolfin Health Apps | NetPro International LLC',
    description:
      'AI-driven healthcare software for scheduling, billing, compliance and documentation: home health, home care, hospice and QMS apps.',
    keywords:
      'Dolfin Health Apps, home health software, home care software, hospice software, healthcare QMS, HIPAA healthcare software',
  },
  career: {
    path: '/career',
    title: 'Careers | NetPro International LLC',
    description:
      'Join NetPro International and help build AI-driven healthcare software. Flat hierarchies, clear communication and full ownership.',
    keywords: 'NetPro International careers, healthcare software jobs, Texas tech jobs',
  },
  contact: {
    path: '/contact',
    title: 'Contact | NetPro International LLC',
    description:
      'Contact NetPro International: ask@netpro.international. In Africa: sales@netpro.africa, or Dr. Everest Okpara, eokpara@netpro.africa.',
    keywords: `contact NetPro International, ask@netpro.international, sales@netpro.africa, Dr. Everest Okpara, ${africaKeywords}`,
  },
} satisfies Record<string, PageSeo>

export const canonicalUrl = (path: string) => (path === '/' ? `${siteOrigin}/` : `${siteOrigin}${path}`)

/** The router's head() shape for one page. */
export function routeHead(seo: PageSeo) {
  const url = canonicalUrl(seo.path)
  return {
    meta: [
      { title: seo.title },
      { name: 'description', content: seo.description },
      { name: 'keywords', content: seo.keywords },
      { property: 'og:site_name', content: siteName },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: seo.title },
      { property: 'og:description', content: seo.description },
      { property: 'og:image', content: ogImage },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
