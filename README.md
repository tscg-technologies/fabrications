# ABC Fabrication — Corporate Website Demo

A modern, responsive, multi-page corporate website built exclusively with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)** for **ABC Fabrication** (Industrial Fabrication & Metal Engineering).

> **Demonstration Notice:** All project entries, testimonials, contact numbers, email addresses, office locations, and form submissions on this website are fictional demonstration placeholders created for showcase purposes.

---

## Project Structure

```text
ABC-Fabrication/
├── index.html                        # Homepage (11 customer-focused sections)
├── about.html                        # About Us
├── services.html                     # All 8 Services Overview
├── projects.html                     # Project Portfolio with JS Category Filtering & Modal
├── industries.html                   # 6 Dedicated Industry Sections
├── contact.html                      # Contact Information, Demo Map & Enquiry Form
├── request-quote.html                # Full Quotation Form with File Upload Validation
├── privacy-policy.html               # Demo Privacy Policy
├── terms-and-conditions.html         # Demo Terms & Conditions
├── services/
│   ├── structural-steel.html
│   ├── custom-metal.html
│   ├── industrial-fabrication.html
│   ├── sheet-metal.html
│   ├── welding.html
│   ├── stainless-steel.html
│   ├── metal-cutting-bending.html
│   └── custom-solutions.html
├── assets/
│   ├── css/
│   │   └── style.css                 # Mobile-first CSS3 design system
│   ├── js/
│   │   └── script.js                 # Reusable header/footer, filtering, modal, carousel & validation
│   └── images/                       # Ready for generated/supplied images
└── README.md
```

---

## Features

- **Zero Frameworks:** Pure HTML5, CSS3, and Vanilla ES6+ JavaScript.
- **Reusable Layout Components:** Shared sticky header (with Services dropdown + mobile drawer) and 4-column footer rendered cleanly via `assets/js/script.js`.
- **Responsive Design:** Mobile-first grid and flexbox layouts verified from `320px` to `1920px`, using `clamp()` typography.
- **Interactive Functionality:**
  - Category filtering on `projects.html`
  - Accessible Project Detail Modal on `index.html` and `projects.html`
  - Testimonial carousel with prev/next/dot controls
  - Client-side validation + file upload checking (`request-quote.html`) + demo submission confirmation
  - Scroll reveal animations respecting `prefers-reduced-motion`
  - Back-to-top button
- **Visual Media:** Real `.webp` fabrication imagery integrated across all pages in `assets/images/` using responsive `.media-frame` containers with zero text overlaid on images.
