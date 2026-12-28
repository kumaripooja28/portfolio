# Pooja Kumari — Developer Portfolio

A responsive developer portfolio built with React, Vite, JavaScript, and CSS.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local development

```sh
npm install
npm run dev
```

Vite prints a local URL after the development server starts.

## Checks and production build

```sh
npm run lint
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deployment

Build the project with `npm run build`, then deploy the contents of `dist/` to a static hosting provider such as GitHub Pages, Netlify, or Vercel. Configure the provider to use `npm run build` as the build command and `dist` as the output directory.

The résumé is served from `public/assets/Pooja_Kumari_Resume.pdf` and copied to `dist/assets/` during the build. Replace that file with an updated PDF at the same path to update the download button.

## Contact form

The contact form validates its required fields in the browser and opens the visitor's default email application with the recipient, subject, and message prefilled. It does not send or store information on a server. A server-backed form requires connecting a trusted form service or adding a backend endpoint.
