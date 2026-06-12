# openRegal — Marketing site (static)

Static marketing website for the openRegal AI governance platform. No build step — works on GitHub Pages.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Landing page — dual-portal overview, Regal AI, demo CTA |
| `product.html` | Platform capabilities, workflow, compliance & runtime |
| `about.html` | Company vision, mission, platform summary |
| `blog.html` | Blog index (24 articles — regulation, incidents, platform) |
| `blog/*.html` | Individual blog articles |
| `security.html` | Trust Center (legacy, not in main nav) |
| `contact.html` | Demo requests |

## Configuration (`assets/site.js`)

Set these before production launch:

```js
const OPENREGAL_DEMO_URL = "https://YOUR_USERNAME.github.io/openRegal_Demo/";
const OPENREGAL_FORM_URL = "https://formspree.io/f/fYOUR_FORM_ID";
const OPENREGAL_SITE_URL = "https://YOUR_USERNAME.github.io/openRegal";
```

- **`OPENREGAL_DEMO_URL`** — `data-demo-link` buttons open the interactive demo. Until set, they relabel to "Request demo access" and link to the contact form.
- **`OPENREGAL_FORM_URL`** — Formspree (or compatible) endpoint for demo requests. Until set, submit opens a `mailto:` fallback.
- **`OPENREGAL_SITE_URL`** — Used for canonical URLs when deployed.

Update `sitemap.xml` and `robots.txt` with your production domain.

## Host on GitHub Pages

### Option A — Project site (`username.github.io/openRegal`)

1. Create a GitHub repo named `openRegal` and push this folder.
2. Go to **Settings → Pages**.
3. Source: **Deploy from a branch**.
4. Branch: `main` (or `master`), folder: `/ (root)`.
5. Site URL: `https://YOUR_USERNAME.github.io/openRegal/`

### Option B — User/org site (`username.github.io`)

Push these files to the root of your `username.github.io` repository.

## Local preview

```bash
cd openRegal
python3 -m http.server 8080
```

Open http://localhost:8080

## Related repo

The clickable product demo lives in `openRegal_Demo` (React/Vite). Build and deploy separately:

```bash
cd openRegal_Demo
npm install
npm run build
# Deploy the dist/ folder to GitHub Pages (or use gh-pages branch)
```
