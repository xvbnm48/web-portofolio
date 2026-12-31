# M Fariz Wisnu Prananda | Portfolio

Static portfolio website built with plain HTML, CSS, and JavaScript, prepared for Cloudflare Pages (`*.pages.dev`).

## Structure

- `public/` contains all publishable static assets (`index.html`, `404.html`, `styles.css`, `main.js`, `favicon.svg`, `_headers`, `robots.txt`).
- `DESIGN.md` records the visual direction, verified contrast tokens, and design decisions (kept outside `public/` so it is not served publicly).

## Local Preview

```bash
python3 -m http.server 8080 --bind 127.0.0.1 --directory public
```

Open `http://127.0.0.1:8080`.

## Deploy to Cloudflare Pages (`*.pages.dev`)

### Option 1: Git Integration (Recommended)
1. Push this repository to GitHub.
2. In the Cloudflare Dashboard, open **Workers & Pages > Create > Pages > Connect to Git**.
3. Select the repository and use these settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `public`

### Option 2: Direct Upload via CLI
Create the Pages project once, then deploy `public/`:

```bash
npx wrangler pages deploy public --project-name=farizprananda --branch=main
```
