# BI3 Wellness Spa — Editorial Luxury Static Website

A complete multi-page website built in pure HTML5, CSS3 and vanilla ES6 JavaScript — no frameworks, no Tailwind, no Bootstrap.

## How it's served

Lovable's preview runs a React app at `/`, so the static site lives in its own folder and the app root forwards to it:

- Static site: `public/bi3/` — every file plain HTML/CSS/JS, exactly the structure you asked for.
- The app's `/` route redirects instantly to `/bi3/`, so opening the preview or published URL lands on the BI3 homepage.

Everything you edit is plain HTML/CSS/JS; the folder can be lifted out and hosted anywhere as-is.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Home — cinematic hero, trust strip, philosophy, signature treatments, featured experience, Why BI3, ambience gallery, expertise, testimonials, CTA, contact, footer |
| `about.html` | Our Story, Philosophy, Approach, Therapists, Hygiene & Privacy, The BI3 Experience, Why Guests Choose BI3, CTA |
| `services.html` | Filterable treatment catalogue (ALL / BODY / THAI / AYURVEDIC / RELAXATION / WELLNESS) with detail modals |
| `service-detail.html` | Full editorial treatment page (Thai Massage as the built example, reusable template) |
| `blogs.html` | Journal of Wellness — large featured article + category-filtered grid |
| `blog-detail.html` | 720–780px editorial reading layout, pull quotes, inline image, related articles |
| `contact.html` | Contact details, hours, map embed slot, WhatsApp/Call CTAs, validated appointment form |

## Design system

- **Palette (CSS custom properties):** deep plum `#6E4A70`, muted mauve `#A16C9B`, warm sand `#E9DED0`, cream `#F8F4EE`, soft ivory `#FCFAF7`, earth brown `#5A4030`, deep charcoal `#24211F`, muted olive `#788F45`, champagne `#C7A66A` used only as a hairline accent. Cream/ivory/sand dominate; plum and earth carry the brand.
- **Type:** Cormorant Garamond for editorial headlines, Inter for body, nav and buttons — loaded via `<link>` with `display=swap`.
- **Layout language:** asymmetric editorial grids, generous whitespace, fine 1px borders, 2–4px radii, small uppercase eyebrow labels, minimal inline-SVG icons, no heavy shadows.
- Reusable classes: `container`, `section`, `eyebrow`, `heading`, `btn`, `card`, `service-card`, `image-card`, `testimonial`, `gallery`, `cta`.

## Behaviour (vanilla JS modules)

- `navigation.js` — overlay header over the hero, becomes fixed cream/blur on scroll; full-screen mobile menu with focus trap.
- `animations.js` — IntersectionObserver reveals, hero scale 1.02→1, staggered CTA entrance; all disabled under `prefers-reduced-motion`.
- `slider.js` — drag/swipe ambience gallery and testimonial carousel.
- `booking.js` — premium booking modal (Name, Phone, Service, Date, Time, Message) with client-side validation, WhatsApp handoff option, no network submit.
- `main.js` — services filtering, service detail modal, contact form validation, mobile sticky bottom bar (CALL / WHATSAPP / BOOK), lazy-loading wiring.

## Imagery

Generated photorealistic South Indian spa photography with consistent warm grading: hero, philosophy portrait, 6 treatment images, 6 gallery frames, blog covers, CTA band. All `loading="lazy"` below the fold, explicit width/height, descriptive alt text. Your uploaded BI3 logo is used exactly as supplied — unmodified — in the header, footer and favicon.

## Content honesty

You asked me to write the copy, so all brand, philosophy and treatment descriptions are original BI3-voiced writing. Anything I cannot know stays as a clearly marked placeholder rather than a fabricated fact: phone, WhatsApp, email, addresses, opening hours, prices, durations, therapist names and testimonials render as `[ADD BI3 PHONE]`-style tokens in one editable constants block in `js/main.js` plus the contact section, so you can fill them in one place. Structured data (`HealthAndBeautyBusiness`) ships with the same placeholders rather than invented values.

## SEO & accessibility

Unique title, meta description, canonical, Open Graph and Twitter tags per page; one H1 each; semantic landmarks; breadcrumbs on detail pages; internal linking across all pages. Keyboard-navigable menu, modals and carousels, visible focus rings, ARIA labels, contrast-checked pairings, accessible form errors.

## Technical notes

- No JS libraries, no build step for the site itself; fonts are the only external request.
- `public/bi3/` structure: `index.html` … `contact.html`, `css/{style,responsive,animations}.css`, `js/{main,navigation,slider,booking,animations}.js`, `images/{hero,services,gallery,blog}/`, `assets/logo.png`.
- Breakpoints at 1200 / 992 / 768 / 480px with dedicated mobile layouts, no horizontal overflow.
