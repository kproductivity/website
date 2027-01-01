# kproductivity/website

Personal professional and academic website for **Francisco Marco-Serrano**, configured for static deployment on **GitHub Pages**.

## Local Development

```bash
npm install
npm run dev
```

Build the static bundle for GitHub Pages into `dist/`:

```bash
npm run build
```

## Editing Content

All bio details, timeline entries, achievements, and writing links live in `src/data/profile.ts`, and the full Google Scholar publication bibliography (with APA and BibTeX citations) lives in `src/data/publications.ts`.

Review and update any role details, direct article URLs, citation counts, or additional publications there before publishing. The contact form is pre-configured to deliver directly to `fmarco@kproductivity.com` via FormSubmit (`contactFormEndpoint` in `src/data/profile.ts`)—the first live submission sends a one-time activation email to that inbox. You can also swap it for a Formspree or Web3Forms URL, or clear it to fall back to `mailto:`.

## GitHub Pages Deployment (`kproductivity.com`)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`, and `public/CNAME` sets the custom domain to `kproductivity.com`.

1. Push to the `main` branch.
2. In your GitHub repository, go to **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
3. Point your DNS records for `kproductivity.com` to GitHub Pages (`A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, plus optional `www` `CNAME` → `kproductivity.github.io`), and enable **Enforce HTTPS**.
4. The workflow builds `dist/` with root paths (`base: '/'`) and publishes the site, `CNAME`, `robots.txt`, `sitemap.xml`, `favicon.svg`, and `og-image.jpg` automatically.