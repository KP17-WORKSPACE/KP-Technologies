# KP Technologies — Corporate Website

A premium, production-quality static website for KP Technologies. No build step, no
dependencies — open `index.html` in a browser, or serve the folder with any static host.

## Pages

| File | Purpose |
|------|---------|
| `index.html` | Home — positioning, capabilities, platform/demo preview, approach, KP Labs, CTA |
| `solutions.html` | Deep dive into each capability area (commerce, ERP, CRM, accounting, web/custom) |
| `platforms.html` | Interactive software demos — **integration-ready**, built for separate apps |
| `innovation.html` | KP Labs — internal R&D culture and the Journal (sample articles) |
| `company.html` | About, who we serve, engineering philosophy, standards |
| `contact.html` | Inquiry form (front-end only) + contact details |

### SEO landing pages (one per head keyword)

| File | Target search intent |
|------|----------------------|
| `ecommerce-development.html` | E-commerce website / software development |
| `erp-software.html` | ERP software development, business management software |
| `crm-software.html` | CRM software development, sales pipeline |
| `accounting-software.html` | Accounting / invoicing / financial software |
| `web-development.html` | Web development company, corporate websites, web apps |
| `custom-software.html` | Custom software development, automation, integrations |

Each has a unique title/description, `Service` + `BreadcrumbList` + `FAQPage` structured
data, a native (no-JS) FAQ accordion, internal links to related solutions, and the shared
trust framing.

### SEO & infrastructure files

- `sitemap.xml` — all indexable URLs (update the domain before launch).
- `robots.txt` — allows crawling + points to the sitemap.
- `404.html` — branded not-found page (`noindex`).

## Structure

```
index.html, solutions.html, platforms.html, innovation.html, company.html, contact.html
assets/
  css/site.css   ← the whole design system (tokens, components, layout)
  js/site.js     ← nav, mobile menu, scroll reveals, year, contact form
logo (1).png, logo white.png, logo.jpg   ← brand marks (wordmark is rendered in CSS)
```

The "KP | Technologies" wordmark in the nav/footer is rendered in CSS (`.logo`), so it
stays crisp and themeable. The PNG/JPG logos remain available for social images, email, etc.

## Design system

Everything lives in `assets/css/site.css`, driven by CSS custom properties under `:root`:
accent blue `--accent: #1a86ff` (from the logo), a monochrome ink/surface scale, Inter +
JetBrains Mono typography, and reusable components (`.btn`, `.card`, `.cap`, `.platform`,
`.lab-card`, `.cta-band`, `.mock`, etc.). Change a token once to re-theme globally.

## Before launch — one global change

Replace **`https://www.kptechnologies.com`** with your real production domain everywhere it
appears: in each page's `<link rel="canonical">`, the Open Graph / JSON-LD URLs, `sitemap.xml`,
and `robots.txt`. A single find-and-replace across the folder does it.

## Things to fill in (clearly marked placeholders)

Nothing fabricated is presented as real. Replace these when you have genuine content:

- **Contact details** — `contact.html` (email, phone, office) and footer.
- **Company facts** — `company.html` (founded, HQ) marked `Editable`.
- **Client logos & testimonials** — the "Trust & clients" section on `index.html`. The logo
  wall and testimonial cards are labelled placeholders; swap in real, attributable names and
  quotes, or remove the blocks until you have them. The *trust signals* beside them
  (code/IP ownership, NDA, milestone delivery, long-term support) are genuine and can stay.
- **KP Labs articles** — `innovation.html` Journal entries are labelled samples.
- **Demo app URLs** — see below.

## SEO built in

- Unique `<title>` + meta description + canonical on every page.
- Open Graph / Twitter cards for social sharing.
- Structured data: `Organization` + `WebSite` (with `SearchAction`) + service catalog on home;
  `BreadcrumbList` on interior pages; `Service` + `FAQPage` on each solution landing page.
- Semantic headings (single `H1` per page), breadcrumbs, and heavy internal linking.
- `sitemap.xml`, `robots.txt`, branded `404.html`, mobile-first responsive layout.
- Analytics/Search Console ready — drop your snippet into the `<head>` (or just before
  `</body>`) across pages when you're ready.

## Connecting the real applications (future integration)

The demos are shells designed to connect to your separately-built apps. In
`platforms.html`, set the URLs in the inline `DEMO_URLS` object:

```js
var DEMO_URLS = {
  ecommerce:         "https://shop-demo.kptechnologies.dev",
  "ecommerce-admin": "https://admin-demo.kptechnologies.dev",
  erp:               "https://erp-demo.kptechnologies.dev",
  crm:               "https://crm-demo.kptechnologies.dev",
  accounting:        "https://books-demo.kptechnologies.dev"
};
```

Each app is expected to live on its **own URL/subdomain** with its own authentication,
database, and backend — keeping this marketing site decoupled from product code.

## Contact form

`contact.html`'s form is intentionally front-end only (no data leaves the browser). Wire
the `data-contact-form` submit handler in `assets/js/site.js` to your email service,
form backend (e.g. Formspree), or CRM/API endpoint to start receiving inquiries.

## Notes

- Responsive from large desktop down to mobile; sticky translucent nav with a mobile menu.
- Scroll-reveal animations respect `prefers-reduced-motion`.
- SEO: per-page `<title>`/description, Open Graph, canonical, and Organization JSON-LD on home.
- No framework lock-in — easy to later port into a CMS or a React/Vite app if desired.
