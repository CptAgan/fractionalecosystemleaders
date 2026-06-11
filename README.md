# Ecosystem Leaders — Landing Site

A premium, single-page React landing site. Near-black aesthetic, off-white type, one refined
amber accent, glassmorphism, bento grids, animated partner→revenue node map. Built with
**React + Tailwind CSS v4 + Lucide React** only.

---

## 1. File structure

```
ecosystem-leaders/
├── index.html              # SEO metadata, OG/Twitter cards, JSON-LD (@graph), font preloads
├── package.json
├── vite.config.js          # React + Tailwind v4 (@tailwindcss/vite)
├── vercel.json
├── .gitignore
├── public/
│   ├── llms.txt            # AI-crawler description of the business
│   ├── robots.txt          # allows search + AI crawlers, links sitemap
│   └── sitemap.xml
└── src/
    ├── main.jsx            # React entry
    ├── index.css           # @import "tailwindcss" + theme tokens + animations
    └── App.jsx             # the entire landing page (all sections)
```

---

## 2. Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs to /dist
npm run preview  # preview the production build
```

Requires Node 18+.

---

## 3. Two things to edit before launch

Open **`src/App.jsx`** and edit the CONFIG block at the very top:

```js
const CALENDLY_URL = "[INSERT CALENDLY LINK]"; // e.g. https://calendly.com/your-handle/20min
const EMAIL = "info@ecosystemleaders.io (public) — form submissions go to xavier@ecosystemleaders.io";
```

- **Calendly** — every "Book a 20-minute call" button points at `CALENDLY_URL`. Paste your real link.
- **Email** — every mailto + the contact form fall back to `EMAIL`.

Then update the domain placeholders in `index.html`, `public/robots.txt`, and `public/sitemap.xml`
(search for `partnershipecosystemleaders.com`) and add a real `public/og-image.png` (1200×630).

---

## 4. Contact form — upgrade path (currently mailto)

V1 uses a **mailto** action (no backend). The form lives in the `Contact` component and submits via
`handleSubmit`. To connect a real backend later, replace the body of `handleSubmit` with a POST —
the `form` state object already holds `{ name, company, email, problem, method }`:

```js
// Formspree example
await fetch("https://formspree.io/f/XXXXXXXX", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json" },
  body: JSON.stringify(form),
});
```

- **Formspree / Webflow / Framer forms** → swap `handleSubmit` for the POST above (or point the
  `<form action>` at the endpoint and remove `e.preventDefault()`).
- **Tally / Typeform** → either embed their script, or keep this form and POST to their API.
- **HubSpot** → use the Forms API submission endpoint with the same `form` payload.

No field names need to change — they already map to standard CRM fields.

---

## 5. Deploy to Vercel

1. Push the folder to a Git repo (GitHub/GitLab/Bitbucket).
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Vite**. Build command `npm run build`, output dir `dist` (auto-detected).
4. Deploy. `llms.txt`, `robots.txt`, and `sitemap.xml` are served from `/public` at the domain root.
5. Add your custom domain in **Settings → Domains** and update the URLs noted in step 3 above.

CLI alternative:
```bash
npm i -g vercel
vercel        # preview
vercel --prod # production
```

---

## 6. Deploy to Replit

1. Create a Repl → **Import from GitHub** (or upload this folder).
2. Replit auto-detects Node. In the Shell: `npm install`.
3. Set the run command to `npm run dev -- --host 0.0.0.0` (dev) or build + preview:
   `npm run build && npm run preview -- --host 0.0.0.0`.
4. Open the webview. For a public deploy, use **Deployments → Static** with build command
   `npm run build` and public dir `dist`.

---

## 7. SEO / AI notes

- One `<h1>`, logical `<h2>`/`<h3>` hierarchy, semantic `<main>`/`<section>`/`<header>`/`<nav>`/`<footer>`, descriptive section IDs, skip-link, real HTML text (no text-in-images).
- JSON-LD `@graph` in `index.html`: Organization, ProfessionalService, WebSite, WebPage, Service (OfferCatalog), FAQPage. **No Person/founder schema** — positioned as a team.
- FAQ copy mirrors the FAQPage schema for snippet + LLM answerability.
- `llms.txt` describes the business as a boutique team of operators for AI crawlers.
