# Omar Ebrahim — UI/UX Portfolio

A premium, minimal portfolio for **Omar Ebrahim**, UI/UX Designer & Front-End Developer based in Alexandria, Egypt. Built with plain HTML5, CSS3, and vanilla JavaScript — no frameworks.

## Overview

The site has two pages:

- **`index.html`** — the main portfolio: hero, about, skills, experience, featured project, and contact.
- **`projects/sh8llny.html`** — a full UI/UX case study for *Sh8llny*, a student training & freelancing platform, covering research, personas, journey maps, wireframes, design system, and final UI.

## Features

- Sticky, blurred navbar with mobile menu and scroll-based active-section highlighting
- Animated hero with a signature "user-flow" node/path background (a nod to the UX flows Omar actually designs), floating gradient blobs, and a floating photo card
- Scroll-reveal animations via [AOS](https://michalsnik.github.io/aos/) (fade-up/left/right, zoom) plus a lightweight custom `IntersectionObserver` fallback
- Full case study page with a lightbox gallery, design-system swatches, journey-map table, and process steps
- Responsive from desktop down to small mobile
- Accessible: skip link, visible focus states, alt text on every image, semantic landmarks, `prefers-reduced-motion` support
- Basic SEO: meta description/keywords, Open Graph + Twitter Card tags, canonical URLs, `robots.txt`, `sitemap.xml`, `manifest.json`, SVG favicon

## Folder Structure

```
├── index.html                  # Main portfolio page
├── manifest.json
├── robots.txt
├── sitemap.xml
├── README.md
├── assets/
│   ├── images/
│   │   ├── hero-photo.png      # Hero portrait
│   │   └── case-study/         # Sh8llny case-study imagery
│   ├── icons/
│   │   └── favicon.svg
│   └── cv/
│       └── Omar_Ebrahim_CV.pdf
├── css/
│   ├── variables.css           # Design tokens (color, type, spacing)
│   ├── base.css                # Reset, buttons, cards, layout helpers
│   ├── header.css               # Navbar
│   ├── hero.css                 # Hero section + signature animation
│   ├── about-skills.css
│   ├── experience.css
│   ├── project-contact-footer.css
│   ├── case-study.css           # Styles specific to the case study page
│   ├── animations.css           # Reveal animations, loader, lightbox
│   └── responsive.css
├── js/
│   ├── main.js                  # Nav, mobile menu, active link, back-to-top, loader
│   └── animations.js            # AOS init + lightbox gallery
└── projects/
    └── sh8llny.html             # Full case study page
```

## Deployment (Netlify)

1. Drag-and-drop the project root folder onto [Netlify Drop](https://app.netlify.com/drop), **or**
2. Connect the Git repository in the Netlify dashboard and set:
   - Build command: *(none — static site)*
   - Publish directory: `/` (project root)
3. Netlify will serve `index.html` at the site root and `projects/sh8llny.html` at `/projects/sh8llny.html`.
4. Update the `<link rel="canonical">`, Open Graph URLs, and `sitemap.xml`/`robots.txt` with your final Netlify (or custom) domain once deployed.

## Customization Guide

- **Colors / type / spacing**: edit the tokens in `css/variables.css` — every component references these CSS variables, so a palette change there propagates everywhere.
- **Copy**: page text lives directly in `index.html` and `projects/sh8llny.html`; update the relevant `<h1>`, `<p>`, etc.
- **CV**: replace `assets/cv/Omar_Ebrahim_CV.pdf` with an updated file (keep the same filename, or update the `href` in both pages' Download CV links).
- **Adding a new project card**: duplicate the `.project-feature` block in `index.html`'s `#projects` section, then build a new case-study page modeled on `projects/sh8llny.html`.
- **Images**: place new imagery in `assets/images/` and reference with a relative path; the gallery on the case study page uses `data-lightbox` on any `<img>` to enable click-to-zoom automatically.
- **Animations**: AOS attributes (`data-aos="fade-up"`, `fade-left`, `fade-right`, `zoom-in`) can be added to any element; no JS changes required.
