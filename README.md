# Atlas Couscous — Corporate Website

Bilingual (**FR | EN**) corporate website and scalable product catalogue for **ATLAS COUSCOUS**, specializing in pasta and couscous manufacturing.

Built with React, Vite, TypeScript, Tailwind CSS, React Router (`HashRouter`), and Lucide React. Configured for static hosting on **GitHub Pages** with centralized **Cloudinary** media management.

---

## Local Development

```bash
npm install
npm run dev
```

To run type-checking and build the production bundle:

```bash
npm run lint
npm run build
npm run preview
```

---

## Replacing Images with Official Cloudinary URLs

All image references live in one centralized file:

`src/config/images.ts`

1. Upload your official company or product photograph to Cloudinary.
2. Copy the exact `https://res.cloudinary.com/.../image/upload/...` URL.
3. Paste it into the matching `cloudinaryUrl` field (e.g. `images.hero.cloudinaryUrl`, `images.logo.cloudinaryUrl`, `images.factory.cloudinaryUrl`) or product key under `images.products`.
4. Do **not** edit component files—`getImageSrc()` automatically adds `f_auto,q_auto` optimization transforms to Cloudinary URLs.

Until an official Cloudinary URL is supplied, core sections display unbranded local editorial photography so the site remains visually complete without inventing fake logos or packaging.

---

## Updating Company Details & Form Endpoints

Open `src/config/site.ts` to configure:

- `siteUrl` — live domain used for canonical URLs and OpenGraph metadata
- `contact` — official address, email, phone number, and business hours
- `social` — official LinkedIn, Instagram, and Facebook links
- `formEndpoints.contact` & `formEndpoints.distributor` — external form service URLs (such as Formspree, Basin, or Web3Forms)

While `formEndpoints` remain empty, both forms run full client-side validation (including a hidden honeypot spam field) and display a clear notice explaining that live delivery awaits endpoint configuration.

---

## Translating & Editing Content

- French (primary): `src/locales/fr.json`
- English (secondary): `src/locales/en.json`
- Product catalogue (13 pasta varieties + 6 couscous entries): `src/data/products.ts`
- Product categories: `src/data/categories.ts`
- Recipes: `src/data/recipes.ts`

All missing company figures, certifications, ingredients, nutritional panels, packaging weights, references, and barcodes are clearly left as editable placeholders (`À compléter` / `To be provided`) so unverified claims are never published.

---

## Deploying to GitHub Pages

1. **Create a GitHub repository** (public or private with Pages enabled on your plan).
2. **Push the source code** to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial Atlas Couscous website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages with Actions**:
   - In GitHub, open **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
4. **Automatic publishing**:
   - The workflow at `.github/workflows/deploy.yml` runs automatically on every push to `main`, builds `./dist` with relative paths (`VITE_BASE_PATH=./`), and deploys to GitHub Pages.
   - To force an explicit subpath (optional), add a repository variable named `VITE_BASE_PATH` with value `/<your-repo>/` under **Settings → Secrets and variables → Actions → Variables**.
5. **Connect a custom domain later**:
   - In **Settings → Pages → Custom domain**, enter your domain and configure the DNS `CNAME` / `A` records as shown by GitHub.
   - Update `siteUrl` in `src/config/site.ts`, plus the domain placeholders inside `index.html`, `public/robots.txt`, and `public/sitemap.xml`.
   - If you use a custom domain at root, ensure `VITE_BASE_PATH` is unset or set to `./` (or `/`).
