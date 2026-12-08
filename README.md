# Jimmy's Auto Service — Static Scaffold Site (GitHub Pages Ready)

Zero-build HTML5 / CSS3 / vanilla JS starter site for **Jimmy's Auto Service** (1422 Crain Hwy S, Glen Burnie, MD 21061 · `(443) 561-6177`).

## Flat-Root File Map
- `index.html` — Home page (click-to-call hero, live hours pill, 4.7★ Google trust card, core services, used cars spotlight)
- `services.html` — Full automotive repair & diagnostics breakdown
- `cars-for-sale.html` — Used car inventory showcase (template slots ready for live lot vehicles)
- `contact.html` — Address, hours, Google Maps link, and callback request form
- `styles.css` — Mobile-first responsive stylesheet with Dark/Light theme tokens
- `main.js` — Deferred vanilla JS (Dark/Light toggle, live English/Español toggle, live shop hours indicator, mobile drawer)
- `favicon.ico` — 1:1 brand icon

## GitHub Pages Deployment (When Back at Desktop)
1. Log into the `sonofaharrison` GitHub account and create a new **Public** repository (e.g., `jimmys-auto-service-demo`). Check **Add a README file** to initialize `main`.
2. Upload all files from this folder directly into the `main` branch root (zero subfolders). **Never overwrite or delete `CNAME`** once a custom domain is attached.
3. Open **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, Folder: `/ (root)` → **Save**.
4. Your live demo URL will publish at `https://sonofaharrison.github.io/jimmys-auto-service-demo/` within 1–2 minutes.
5. When pitching or closing the client, attach a custom domain (e.g., `jimmysautoservicegb.com`) via **Settings → Pages → Custom domain** and point GoDaddy DNS `@` A records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` and `www` CNAME to `sonofaharrison.github.io`.
