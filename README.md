# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Deploying On Vercel

This project is ready to deploy on Vercel as a static Vite app.

`vercel.json` configures:

- the Vite framework preset
- `npm run build` as the build command
- `dist` as the output directory
- a catch-all rewrite to `/index.html` so TanStack Router routes keep working on refresh and direct visits

In the Vercel dashboard, import the repository and use:

- Build Command: `npm run build`
- Output Directory: `dist`

If Vercel does not auto-detect the package manager, install dependencies with your preferred lockfile and redeploy.

## Deploying On cPanel

This project is ready to deploy on cPanel as a static Vite app.

1. Build the app locally:

```sh
npm install
npm run build
```

2. Upload the contents of `dist` to your cPanel site root, usually `public_html`.

3. Make sure `dist/.htaccess` is uploaded with the other files. It is copied from `public/.htaccess` during the Vite build and lets Apache serve client-side routes like `/services`, `/products`, and `/contact` through `index.html`.

4. If the domain is hosted in a subfolder instead of the domain root, set Vite's `base` option before building so asset URLs include that subfolder.
