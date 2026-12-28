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

## GitHub Pages deployment

The repository root contains a GitHub Actions workflow at `.github/workflows/deploy-portfolio.yml`. It builds this app from `DPortfolios/` and publishes `dist/` to GitHub Pages on pushes to `main`.

In the repository settings, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. Also confirm **Settings → Actions → General → Workflow permissions** allows the workflow to use the `GITHUB_TOKEN`. After the workflow succeeds, the site is available at `https://kumaripooja28.github.io/portfolio/`.

If GitHub Pages was switched to GitHub Actions after the latest code push, run **Deploy portfolio to GitHub Pages** once from the repository's **Actions** tab to publish that existing commit.

To deploy manually to another static host, run `npm run build` and publish `dist/`. The Vite base path is configured for this repository's `/portfolio/` URL; change `base` in `vite.config.js` if deploying at a different path.

The résumé is served from `public/assets/Pooja_Kumari_Resume.pdf` and copied to `dist/assets/` during the build. Replace that file with an updated PDF at the same path to update the download button.

## Contact form

The contact form validates its required fields in the browser and opens the visitor's default email application with the recipient, subject, and message prefilled. It does not send or store information on a server. A server-backed form requires connecting a trusted form service or adding a backend endpoint.
