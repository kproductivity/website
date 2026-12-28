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

All bio details, timeline entries, achievements, publications (with APA and BibTeX citations), and writing links live in a single file:

- `src/data/profile.ts`

Review and update any dates, direct LinkedIn slug, direct Google Scholar profile URL (`?user=...`), or additional publications there before publishing.

## GitHub Pages Deployment

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`.

1. Push to the `main` branch.
2. In your GitHub repository, go to **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
3. The workflow builds `dist/` with relative asset paths (`base: './'`) and publishes it automatically.