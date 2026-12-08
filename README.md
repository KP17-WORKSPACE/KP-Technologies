# KP Technologies — Corporate Website

A premium, production-quality static website for KP Technologies. No build step, no
dependencies — open `index.html` in a browser, or serve the folder with any static host.

## Pages

Navigation: **Services · Pricing · About · Contact** (primary CTA: "Get a quote").

| File | Purpose |
|------|---------|
| `index.html` | Home — hero with auto-advancing project slider (01/03), trust strip, numbered "What we do", solution showcase 01–06, PROJECT 01/02/03 rows, why us, how we work, pricing models, testimonials & guarantees, numbered FAQ, CTA |
| `solutions.html` | Services hub — every capability area in customer language, linking to its page and pricing |
| `pricing.html` | One-time vs subscription models, what each solution includes (no published amounts — everything quoted in writing), Pay-After-Satisfaction policy, comparison table, FAQ |
| `company.html` | About, who we serve, engineering philosophy, standards |
| `contact.html` | "Share your details, we'll call you back" — form (front-end only), what-happens-next steps, contact details |

### Service pages (one per head keyword)

Each has: hero with image, the customer problem, a dark **"How it will look" gallery**
(`#screens`, 3 images), **"What you get" modules with plain-language feature bullets**,
pricing teaser (quote-based, no amounts), FAQ with structured data, related services, CTA.

| File | Target search intent |
|------|----------------------|
| `ecommerce-development.html` | E-commerce website / online store development |
| `erp-software.html` | ERP / business management software |
| `crm-software.html` | CRM software |
| `accounting-software.html` | Accounting / invoicing software |
| `hrms-software.html` | HRMS / employee management software |
| `web-development.html` | Web development, corporate websites |
| `custom-software.html` | Custom software, automation, integrations |

### SEO & infrastructure

- `sitemap.xml` — all indexable URLs (update the domain before launch).
- `robots.txt` — allows crawling + points to the sitemap.
- `404.html` — branded not-found page (`noindex`).
- Unique titles/descriptions, Open Graph, canonical, Organization/Service/FAQ JSON-LD,
  semantic headings, internal linking, mobile-first responsive layout.

## Structure

```
*.html                 ← pages (plain HTML, no framework)
assets/
  css/site.css         ← the whole design system (tokens, components, layout)
  js/site.js           ← nav, mobile menu, reveals, hero slider, solution showcase, form
  img/                 ← YOUR images — see assets/img/README.md for the exact filenames
logo (1).png, logo white.png, logo.jpg   ← brand marks (wordmark is rendered in CSS)
```

## Before launch — checklist

1. **Images** — add every file listed in `assets/img/README.md` (the site uses plain
   `<img>` tags with no fallbacks; missing files show as broken images).
2. **Projects** — edit the `[ Project name ]` placeholders in `index.html`
   (hero slider captions + PROJECT 01/02/03 rows).
3. **Contact details** — footer email/phone/city on every page, `contact.html` side panel,
   and the social links (`#` placeholders) in the footer.
4. **Testimonials** — replace the sample quotes on `index.html` with real, attributable ones.
5. **Company facts** — `company.html` (founded, HQ).
6. **Domain** — find-and-replace `https://www.kptechnologies.com` across the folder
   (canonicals, JSON-LD, `sitemap.xml`, `robots.txt`).
7. **Contact form** — wire the `data-contact-form` handler in `assets/js/site.js` to your
   email service, form backend, or CRM. The on-screen success message already promises a
   call back within one business day — make sure that promise is kept.

## Positioning (baked into the copy)

- Plain language a non-technical business owner understands.
- **Pay only after satisfaction** — milestones reviewed and approved before payment.
- **No published prices** — every project is quoted free, itemised, in writing.
- One-time purchase (own the code & IP) or monthly subscription (everything handled).
- Contact flow promises a **call back**, not paperwork.
