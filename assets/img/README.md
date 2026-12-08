# Your images — required files

The site now uses **plain images with no fallbacks**. Until you add a file, its spot
shows the browser's broken-image icon, so **add all of these before showing the site
to anyone**. Exact filenames matter. PNG is referenced; a JPG/WebP renamed to `.png`
also works (browsers render by content, not extension).

## Projects (homepage hero slider + "Our work" section)

| Filename | Where it appears | Suggested size |
|---|---|---|
| `project-1.png` | Hero slider slide 1 + PROJECT 01 row | 1400×900 (landscape) |
| `project-2.png` | Hero slider slide 2 + PROJECT 02 row | 1400×900 |
| `project-3.png` | Hero slider slide 3 + PROJECT 03 row | 1400×900 |

After adding, edit the captions: in `index.html` search for `[ Project name ]`
(both in the hero slider figcaptions and the PROJECT rows).

**More than 3 projects?** In `index.html`, copy a `<figure class="psl-slide">` block
and a `<button class="psl-dot">`, and update the two "/ 03" counters.

## Solutions showcase (homepage 01–06 + Services page)

| Filename | Solution |
|---|---|
| `product-ecommerce.png` | E-commerce (also on Services page) |
| `product-erp.png` | ERP & Operations |
| `product-crm.png` | CRM & Sales (also on Services page) |
| `product-accounting.png` | Accounting (also on Services page) |
| `product-hrms.png` | HRMS |
| `product-web.png` | Websites & Portals |

Landscape screenshots ~1000×620. Keep one aspect ratio across the set.

## Service page heroes

`hero-ecommerce.png`, `hero-erp.png`, `hero-crm.png`, `hero-accounting.png`,
`hero-hrms.png`, `hero-web.png`, `hero-custom.png` — ~1000×750 each.

## Service page galleries ("How it will look" — 3 screens per service)

| Files | Page |
|---|---|
| `ecommerce-1.png` `ecommerce-2.png` `ecommerce-3.png` | E-commerce |
| `erp-1.png` `erp-2.png` `erp-3.png` | ERP |
| `crm-1.png` `crm-2.png` `crm-3.png` | CRM |
| `accounting-1.png` `accounting-2.png` `accounting-3.png` | Accounting |
| `hrms-1.png` `hrms-2.png` `hrms-3.png` | HRMS |
| `web-1.png` `web-2.png` `web-3.png` | Web development |
| `custom-1.png` `custom-2.png` `custom-3.png` | Custom software |

Gallery images are cropped to a 16:11 frame (top-aligned). Suggested order per page:
main screen → admin/second screen → mobile view. Captions are editable in each page's
`#screens` section.

## About page

`team.png` — office / team photo.

## Tips

- Compress every file to under ~300 KB (https://squoosh.app) so pages stay fast.
- Crop screenshots to the app window only — no desktop background.
- The hero slider crops images to a 16:10.5 frame (top-aligned), so keep the
  important part of each screenshot near the top.
