# KP Technologies — Static Website

A responsive, SEO-first static website built with semantic HTML5, lightweight custom CSS and vanilla JavaScript. No framework, build step, package manager or third-party runtime is required.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static web server. For example:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Before publishing — required edits

1. **Logo:** The original logo attachment was not present in the conversation. `assets/logo-dark.svg` and `assets/logo-light.svg` recreate the described `KP | Technologies` wordmark and can be replaced with the official SVG/PNG files.
2. **Domain / SEO:** Replace `https://www.your-domain.in/` in `index.html` JSON-LD and Open Graph metadata, `robots.txt`, and `sitemap.xml` with the final canonical HTTPS domain. Update the title and description to match the final positioning.
3. **Callback delivery:** The callback form is front-end only until connected. In `script.js`, set `SITE_CONFIG.formEndpoint` to your secure HTTPS endpoint. The site POSTs JSON containing `name`, `phone`, `country_code`, `service`, `preferred_call_time`, `brief`, `consent` and `source`. Validate and rate-limit submissions server-side, protect against spam, and send a clear success response. Do not put private API keys in this static JavaScript.
4. **Contact details and WhatsApp:** In `script.js`, set `SITE_CONFIG.whatsappNumber` to the official business WhatsApp number in international format using digits only, including the country code (for example, `919876543210` for an Indian number). Do not include `+`, spaces or hyphens. Every WhatsApp action across the page reads this one setting and opens `https://wa.me/` with a relevant pre-filled message. Until a valid number is configured, WhatsApp actions send visitors to the callback form and show a setup note rather than opening an unknown number. Also add the approved business email, registered business name and address wherever appropriate. No contact number, email address, customer testimonial or rating has been invented in this template.
5. **Portfolio:** The four numbered project descriptions are illustrative delivery scopes, not verified client case studies. Replace them with client-approved project names, details, live links and genuine outcomes before presenting them as completed work.
6. **Legal:** `privacy-policy.html` and `terms.html` are starter templates with items marked for completion. Adapt them to the actual business, data flows, vendors and applicable laws before launch.
7. **Analytics / consent:** No analytics or tracking pixels are installed. Add them only when needed and update the privacy notice and consent experience to reflect the actual tools used.

## Main files

- `index.html` — all page sections, metadata and Organization / WebSite / Service JSON-LD.
- `styles.css` — responsive layout, brand system and screenshot-first project gallery styling.
- `script.js` — mobile navigation, intent-to-form selection, project gallery, callback form handling and central WhatsApp link configuration.
- `assets/` — editable wordmark SVGs, favicon, screenshot placeholders and image folders.
- `privacy-policy.html`, `terms.html` — legal page starters.
- `robots.txt`, `sitemap.xml` — crawl directives and sitemap template.

## Project showcase layout

The projects are displayed as four vertically stacked, white-background case studies. Each row includes a project number, category, challenge, deliverables, scope tags, a main screenshot and four selectable screenshot positions. The rows alternate image/text placement on wider screens and stack in a single vertical flow on mobile. There is no horizontal project scroller or horizontal project selector.

### Project gallery image paths

Add WebP, JPG or PNG screenshots using these exact names and paths. **Keep the `assets/placeholders/` folder**; it supplies a clean placeholder until a real screenshot is added.

| Project | Main / gallery screenshots |
|---|---|
| 01 E-Commerce | `assets/projects/01-ecommerce/cover.webp`, `catalogue.webp`, `product-detail.webp`, `mobile-store.webp` |
| 02 ERP Platform | `assets/projects/02-erp/cover.webp`, `inventory.webp`, `procurement.webp`, `reports.webp` |
| 03 CRM + HRMS | `assets/projects/03-crm-hrms/cover.webp`, `pipeline.webp`, `employee-portal.webp`, `attendance.webp` |
| 04 Custom Websites | `assets/projects/04-custom-website/cover.webp`, `services.webp`, `campaign.webp`, `mobile.webp` |

### Gallery controls

- The arrows on each large project preview move to the previous or next screenshot.
- Selecting a thumbnail updates the large screenshot and the image counter.
- Clicking the large screenshot opens an expanded viewer with Previous / Next buttons.
- While the expanded viewer is open, the left/right keyboard arrows also navigate; Escape closes it.
- The galleries are image-first and support real desktop, mobile and admin screenshots. Keep the aspect ratio of mobile captures; do not stretch them to fill a desktop crop.

### E-commerce feature screenshots

Add these files to `assets/ecommerce-features/`:

- `01-search-filter.webp` — product listing, search and filters
- `02-product-inventory.webp` — product variants and inventory controls
- `03-checkout-payment.webp` — cart / checkout and payment methods
- `04-order-management.webp` — order and customer management
- `05-admin-analytics.webp` — sales and analytics dashboard

You can use `.jpg` or `.png` instead of `.webp`, but update the matching `data-image-src` value in `index.html`.

## Screenshot recommendations

- Capture the actual UI at 1440px or 1600px wide for desktop project screenshots; crop cleanly without browser tabs, desktop clutter or personal data.
- Use 16:10 or 16:9 desktop screenshots where possible. Keep text readable and do not stretch mobile screenshots to fill a desktop frame.
- Provide varied views for each project: homepage / overview, an important workflow, an admin or detail screen, and a mobile / responsive view.
- Prefer WebP, target roughly 150–350 KB per image where quality permits, and remove real customer names, phone numbers, email addresses, payment data and credentials.
- Use only client-approved project names, screenshots, live links and measurable outcomes. The four project descriptions remain illustrative build scopes until you replace or approve them.

## Performance notes

The page uses no external JavaScript libraries, image CDNs or icon fonts. It loads Plus Jakarta Sans from Google Fonts with `display=swap` and system-font fallbacks for a consistent visual identity; all icons, including WhatsApp, are inline SVG. Project screenshots are loaded as they approach the viewport, while the existing e-commerce feature cards retain their compact layout and dedicated image slots.


## Client logo showcase

The homepage includes an eight-slot client logo grid after the project case studies. Replace each placeholder SVG with an approved client logo (SVG preferred; transparent PNG or WebP also work). The image paths are:

- `assets/clients/client-01.svg` through `assets/clients/client-08.svg`

You can replace the files in place while keeping the same filenames, or update each matching `src` in the Clients section of `index.html`. Use consistent visual height, preserve the brand's original aspect ratio, and obtain permission before displaying client marks.

## Testimonials

The homepage includes three responsive testimonial slots: one featured quote and two supporting quotes. In `index.html`, replace each `.testimonial-placeholder` with a genuine client-approved quote, then replace the client name, designation, company and project type fields. Do not publish the visible placeholder text as a real review. Do not add star ratings or review counts unless they are independently verifiable and permitted for display. Keep the person's approval for the quote and attribution.

The testimonial area is intentionally static rather than an auto-rotating carousel: all available feedback remains visible, readable and keyboard-accessible without horizontal scrolling. On mobile, the three cards stack vertically.

## WhatsApp chat actions

The site includes contextual WhatsApp entry points in the desktop header, mobile navigation, hero, quick-intent panel, solution summary, each project case study, e-commerce integration strip, startup/innovation block, FAQ contact area, callback section and footer. There is intentionally no persistent floating WhatsApp button.

All links use one setting near the top of `script.js`:

```js
whatsappNumber: "919876543210"
```

Replace the example above with the official KP Technologies business WhatsApp number in international format, digits only. For India, include `91` followed by the number. The links generate `https://wa.me/<number>?text=<encoded-message>` URLs and include context-specific pre-filled messages for the relevant service or project. Test the links on both desktop WhatsApp Web and a mobile device before launch.

Until a valid business number is configured, clicking a WhatsApp action takes the visitor to the callback form and displays a setup note. This avoids publishing a fake or unverified phone number. The privacy policy should be updated with the actual WhatsApp Business account and contact-handling practices before publication.


## Typography

The site uses **Plus Jakarta Sans** for a modern, clean business-software look. Body copy and compact supporting labels have been lifted slightly for readability while the existing headline scale and section hierarchy are preserved. A system-font fallback remains available if the web font cannot load.
