/* ==========================================================================
   ABC Fabrication — Shared UI, Navigation & Interactive Behavior
   Vanilla ES6+ JavaScript | No External Dependencies
   ========================================================================== */

(() => {
  'use strict';

  const SERVICES_LIST = [
    { slug: 'structural-steel', title: 'Structural Steel Fabrication', href: 'services/structural-steel.html' },
    { slug: 'custom-metal', title: 'Custom Metal Fabrication', href: 'services/custom-metal.html' },
    { slug: 'industrial-fabrication', title: 'Industrial Fabrication', href: 'services/industrial-fabrication.html' },
    { slug: 'sheet-metal', title: 'Sheet Metal Fabrication', href: 'services/sheet-metal.html' },
    { slug: 'welding', title: 'Welding Services', href: 'services/welding.html' },
    { slug: 'stainless-steel', title: 'Stainless Steel Fabrication', href: 'services/stainless-steel.html' },
    { slug: 'metal-cutting-bending', title: 'Metal Cutting & Bending', href: 'services/metal-cutting-bending.html' },
    { slug: 'custom-solutions', title: 'Custom Fabrication Solutions', href: 'services/custom-solutions.html' }
  ];

  const PROJECTS_DATA = {
    'structural-steel-framework': {
      title: 'Structural Steel Framework',
      category: 'Structural Steel',
      image: 'assets/images/project-structural-steel.webp',
      alt: 'Illustrative demo structural steel framework assembly with trusses and columns',
      summary: 'Illustrative portfolio example demonstrating multi-span structural steel columns, roof trusses, and bolted connection assemblies fabricated for a commercial warehouse shell.',
      scope: [
        'Primary wide-flange columns and fabricated roof truss sections',
        'Precision-drilled base plates, gussets, and splice connections',
        'Surface preparation and industrial primer coating prior to dispatch'
      ],
      specs: {
        'Demo Category': 'Structural Steel',
        'Typical Material': 'Structural Carbon Steel Sections',
        'Key Processes': 'Cutting, Drilling, Fit-up, Welding',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    },
    'industrial-metal-structures': {
      title: 'Industrial Metal Structures',
      category: 'Industrial Fabrication',
      image: 'assets/images/industry-industrial-plants.webp',
      alt: 'Illustrative demo heavy-duty industrial equipment platform and access structure',
      summary: 'Illustrative portfolio example showcasing heavy-duty equipment support frames, access platforms, and safety guardrail assemblies built for plant operations.',
      scope: [
        'Heavy-section skid frames and machinery mounting bases',
        'Elevated walkway grating supports with integrated handrails',
        'Dimensional inspection of bolt-hole centers and flatness'
      ],
      specs: {
        'Demo Category': 'Industrial Fabrication',
        'Typical Material': 'Heavy Plate & Channel Sections',
        'Key Processes': 'Plate Forming, Structural Welding',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    },
    'custom-fabricated-components': {
      title: 'Custom Fabricated Components',
      category: 'Custom Metalwork',
      image: 'assets/images/project-custom-components.webp',
      alt: 'Illustrative demo custom fabricated metal brackets, housings, and assemblies',
      summary: 'Illustrative portfolio example highlighting repeatable custom brackets, machine guards, and bespoke transition housings manufactured to customer drawings.',
      scope: [
        'Drawing-based component nesting and precision forming',
        'Fixture-assisted assembly for consistent batch repeatability',
        'Deburring, edge finishing, and protective surface treatment'
      ],
      specs: {
        'Demo Category': 'Custom Metalwork',
        'Typical Material': 'Mild Steel & Alloy Plate',
        'Key Processes': 'CNC Cutting, Bending, TIG/MIG Welding',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    },
    'stainless-steel-fabrication': {
      title: 'Stainless Steel Fabrication',
      category: 'Stainless Steel',
      image: 'assets/images/project-stainless-steel.webp',
      alt: 'Illustrative demo brushed stainless steel fabrication assembly and enclosures',
      summary: 'Illustrative portfolio example featuring corrosion-resistant stainless steel enclosures, process hoppers, and clean-finish support frames.',
      scope: [
        'Dedicated stainless steel handling and contamination-free tooling',
        'Precision TIG welding with clean weld-seam finishing',
        'Brushed and satin surface finishing for industrial environments'
      ],
      specs: {
        'Demo Category': 'Stainless Steel',
        'Typical Material': 'Austenitic Stainless Steel Sheet & Tube',
        'Key Processes': 'TIG Welding, Forming, Seam Finishing',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    },
    'sheet-metal-enclosures': {
      title: 'Precision Sheet Metal Enclosures',
      category: 'Sheet Metal',
      image: 'assets/images/sheet-metal-fabrication.webp',
      alt: 'Illustrative demo formed sheet metal electrical and machinery control cabinets',
      summary: 'Illustrative portfolio example of formed sheet metal control cabinets, ventilation louvers, and modular panel assemblies.',
      scope: [
        'Multi-bend sheet forming with tight angular tolerances',
        'Integrated mounting studs, hinge cutouts, and cable entry plates',
        'Consistent corner welding and smooth grind finishing'
      ],
      specs: {
        'Demo Category': 'Sheet Metal',
        'Typical Material': 'Cold-Rolled & Galvanized Sheet',
        'Key Processes': 'Shearing, Press Brake Bending, Spot Welding',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    },
    'mezzanine-platform-assembly': {
      title: 'Warehouse Mezzanine Steelwork',
      category: 'Structural Steel',
      image: 'assets/images/structural-steel-fabrication.webp',
      alt: 'Illustrative demo steel mezzanine decking frame and stair stringer assembly',
      summary: 'Illustrative portfolio example illustrating modular mezzanine framing, stair stringers, and pallet-gate safety rails for logistics storage.',
      scope: [
        'Modular beam-and-column grid engineered for bolt-together assembly',
        'Fabricated stair treads, stringers, and perimeter kickplates',
        'Numbered component marking for organized site installation'
      ],
      specs: {
        'Demo Category': 'Structural Steel',
        'Typical Material': 'Hollow & Open Structural Profiles',
        'Key Processes': 'Sawing, Punching, Welding, Coating',
        'Example Status': 'Illustrative Demo Portfolio Item'
      }
    }
  };

  function getBasePath() {
    return document.body.dataset.base || '';
  }

  function resolveUrl(path) {
    return `${getBasePath()}${path}`;
  }

  function getBrandLogoSVG() {
    return `
      <svg class="brand-mark" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="2" y="2" width="40" height="40" rx="6" fill="#172B3A"/>
        <path d="M11 12H33V16.5H24.5V27.5H33V32H11V27.5H19.5V16.5H11V12Z" fill="#FFFFFF"/>
        <path d="M29 18.5L35 22L29 25.5V18.5Z" fill="#F28C28"/>
        <rect x="2" y="38" width="40" height="4" rx="1" fill="#F28C28"/>
      </svg>
    `;
  }

  /* --------------------------------------------------------------------------
     Header Injection & Navigation Interactions
     -------------------------------------------------------------------------- */
  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const activeNav = document.body.dataset.nav || '';
    const activeService = document.body.dataset.service || '';

    const dropdownItems = SERVICES_LIST.map((service) => {
      const isActive = activeService === service.slug ? ' active' : '';
      return `<li><a class="dropdown-link${isActive}" href="${resolveUrl(service.href)}">${service.title}</a></li>`;
    }).join('');

    const mobileSubItems = SERVICES_LIST.map((service) => {
      const isActive = activeService === service.slug ? ' active' : '';
      return `<a class="${isActive}" href="${resolveUrl(service.href)}">${service.title}</a>`;
    }).join('');

    header.innerHTML = `
      <div class="container header-inner">
        <a class="brand-logo" href="${resolveUrl('index.html')}" aria-label="ABC Fabrication Home">
          ${getBrandLogoSVG()}
          <span class="brand-text">
            <span class="brand-name">ABC Fabrication</span>
            <span class="brand-tagline">Industrial Metal Engineering</span>
          </span>
        </a>

        <nav class="nav-desktop" aria-label="Primary Navigation">
          <ul class="nav-list">
            <li class="nav-item">
              <a class="nav-link${activeNav === 'home' ? ' active' : ''}" href="${resolveUrl('index.html')}">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link${activeNav === 'about' ? ' active' : ''}" href="${resolveUrl('about.html')}">About Us</a>
            </li>
            <li class="nav-item has-dropdown" id="desktop-services-item">
              <button type="button"
                class="nav-link nav-dropdown-toggle${activeNav === 'services' ? ' active' : ''}"
                aria-expanded="false"
                aria-controls="desktop-services-menu">
                Services
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
                </svg>
              </button>
              <ul class="dropdown-menu" id="desktop-services-menu" role="menu">
                ${dropdownItems}
                <li class="dropdown-divider" role="separator"></li>
                <li><a class="dropdown-link dropdown-all" href="${resolveUrl('services.html')}">View All Services &rarr;</a></li>
              </ul>
            </li>
            <li class="nav-item">
              <a class="nav-link${activeNav === 'projects' ? ' active' : ''}" href="${resolveUrl('projects.html')}">Projects</a>
            </li>
            <li class="nav-item">
              <a class="nav-link${activeNav === 'industries' ? ' active' : ''}" href="${resolveUrl('industries.html')}">Industries</a>
            </li>
            <li class="nav-item">
              <a class="nav-link${activeNav === 'contact' ? ' active' : ''}" href="${resolveUrl('contact.html')}">Contact</a>
            </li>
          </ul>
          <a class="btn btn-primary btn-sm header-cta" href="${resolveUrl('request-quote.html')}">Request a Quote</a>
        </nav>

        <button type="button"
          class="mobile-toggle"
          id="mobile-menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-nav-drawer"
          aria-label="Open navigation menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>

      <nav class="mobile-nav" id="mobile-nav-drawer" aria-label="Mobile Navigation">
        <ul class="mobile-nav-list">
          <li><a class="mobile-nav-link${activeNav === 'home' ? ' active' : ''}" href="${resolveUrl('index.html')}">Home</a></li>
          <li><a class="mobile-nav-link${activeNav === 'about' ? ' active' : ''}" href="${resolveUrl('about.html')}">About Us</a></li>
          <li>
            <button type="button"
              class="mobile-dropdown-btn${activeNav === 'services' ? ' active' : ''}"
              id="mobile-services-toggle"
              aria-expanded="${activeNav === 'services' ? 'true' : 'false'}"
              aria-controls="mobile-services-submenu">
              <span>Services</span>
              <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
              </svg>
            </button>
            <div class="mobile-submenu${activeNav === 'services' ? ' open' : ''}" id="mobile-services-submenu">
              <a href="${resolveUrl('services.html')}">All Fabrication Services</a>
              ${mobileSubItems}
            </div>
          </li>
          <li><a class="mobile-nav-link${activeNav === 'projects' ? ' active' : ''}" href="${resolveUrl('projects.html')}">Projects</a></li>
          <li><a class="mobile-nav-link${activeNav === 'industries' ? ' active' : ''}" href="${resolveUrl('industries.html')}">Industries</a></li>
          <li><a class="mobile-nav-link${activeNav === 'contact' ? ' active' : ''}" href="${resolveUrl('contact.html')}">Contact</a></li>
        </ul>
        <div class="mobile-cta-wrap">
          <a class="btn btn-primary" href="${resolveUrl('request-quote.html')}">Request a Quote</a>
        </div>
      </nav>
    `;

    initHeaderEvents(header);
  }

  function initHeaderEvents(header) {
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const mobileServicesToggle = document.getElementById('mobile-services-toggle');
    const mobileSubmenu = document.getElementById('mobile-services-submenu');
    const desktopDropdownItem = document.getElementById('desktop-services-item');
    const desktopDropdownBtn = desktopDropdownItem?.querySelector('.nav-dropdown-toggle');

    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.toggle('open');
        mobileToggle.setAttribute('aria-expanded', String(isOpen));
        mobileToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      });
    }

    if (mobileServicesToggle && mobileSubmenu) {
      mobileServicesToggle.addEventListener('click', () => {
        const isOpen = mobileSubmenu.classList.toggle('open');
        mobileServicesToggle.setAttribute('aria-expanded', String(isOpen));
      });
    }

    if (desktopDropdownItem && desktopDropdownBtn) {
      desktopDropdownBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = desktopDropdownItem.classList.toggle('open');
        desktopDropdownBtn.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (event) => {
        if (!desktopDropdownItem.contains(event.target)) {
          desktopDropdownItem.classList.remove('open');
          desktopDropdownBtn.setAttribute('aria-expanded', 'false');
        }
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
          desktopDropdownItem.classList.remove('open');
          desktopDropdownBtn.setAttribute('aria-expanded', 'false');
          if (mobileDrawer?.classList.contains('open')) {
            mobileDrawer.classList.remove('open');
            mobileToggle?.setAttribute('aria-expanded', 'false');
          }
        }
      });
    }

    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 16);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     Footer Injection
     -------------------------------------------------------------------------- */
  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="brand-logo" href="${resolveUrl('index.html')}" aria-label="ABC Fabrication Home">
              ${getBrandLogoSVG()}
              <span class="brand-text">
                <span class="brand-name">ABC Fabrication</span>
                <span class="brand-tagline">Industrial Metal Engineering</span>
              </span>
            </a>
            <p class="footer-desc">
              Dependable industrial metal fabrication and structural steel solutions tailored for commercial, manufacturing, and infrastructure projects. (Demo Corporate Website)
            </p>
            <div class="social-row" aria-label="Social Media Placeholders">
              <a class="social-link" href="#footer-social" aria-label="LinkedIn Placeholder (Demo)" title="LinkedIn Placeholder (Demo)">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.94V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z"/></svg>
              </a>
              <a class="social-link" href="#footer-social" aria-label="X / Twitter Placeholder (Demo)" title="X / Twitter Placeholder (Demo)">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a class="social-link" href="#footer-social" aria-label="YouTube Placeholder (Demo)" title="YouTube Placeholder (Demo)">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.58 7.19a2.75 2.75 0 00-1.94-1.94C17.93 4.8 12 4.8 12 4.8s-5.93 0-7.64.45A2.75 2.75 0 002.42 7.19C2 8.9 2 12 2 12s0 3.1.42 4.81a2.75 2.75 0 001.94 1.94c1.71.45 7.64.45 7.64.45s5.93 0 7.64-.45a2.75 2.75 0 001.94-1.94C22 15.1 22 12 22 12s0-3.1-.42-4.81zM10 15V9l5.2 3L10 15z"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 class="footer-heading">Quick Links</h3>
            <ul class="footer-links">
              <li><a href="${resolveUrl('index.html')}">Home</a></li>
              <li><a href="${resolveUrl('about.html')}">About Us</a></li>
              <li><a href="${resolveUrl('services.html')}">Services</a></li>
              <li><a href="${resolveUrl('projects.html')}">Projects</a></li>
              <li><a href="${resolveUrl('industries.html')}">Industries</a></li>
              <li><a href="${resolveUrl('contact.html')}">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-heading">Services</h3>
            <ul class="footer-links">
              <li><a href="${resolveUrl('services/structural-steel.html')}">Structural Steel Fabrication</a></li>
              <li><a href="${resolveUrl('services/custom-metal.html')}">Custom Metal Fabrication</a></li>
              <li><a href="${resolveUrl('services/industrial-fabrication.html')}">Industrial Fabrication</a></li>
              <li><a href="${resolveUrl('services/sheet-metal.html')}">Sheet Metal Fabrication</a></li>
              <li><a href="${resolveUrl('services/welding.html')}">Welding Services</a></li>
            </ul>
          </div>

          <div>
            <h3 class="footer-heading">Contact (Demo)</h3>
            <ul class="footer-contact-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                <span>+1 (555) 014-8920 (Demo)</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span>enquiries@abcfabrication-demo.example</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>420 Industrial Park Way, Sector 7, Demo City, 00000</span>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>Copyright &copy; 2026 ABC Fabrication. All Rights Reserved. | Showcase Demo Website</p>
          <div class="footer-legal">
            <a href="${resolveUrl('privacy-policy.html')}">Privacy Policy</a>
            <a href="${resolveUrl('terms-and-conditions.html')}">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     Back-to-Top Button
     -------------------------------------------------------------------------- */
  function initBackToTop() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="18 15 12 9 6 15"></polyline>
      </svg>
    `;
    document.body.appendChild(btn);

    const toggleVisibility = () => {
      btn.classList.toggle('visible', window.scrollY > 360);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();

    btn.addEventListener('click', () => {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Testimonial Carousel
     -------------------------------------------------------------------------- */
  function initTestimonialCarousel() {
    const carousel = document.getElementById('testimonial-carousel');
    if (!carousel) return;

    const cards = Array.from(carousel.querySelectorAll('.testimonial-card'));
    const dots = Array.from(carousel.querySelectorAll('.carousel-dot'));
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    if (!cards.length) return;

    let activeIndex = 0;

    function updateCarousel(index) {
      activeIndex = (index + cards.length) % cards.length;
      cards.forEach((card, i) => {
        card.classList.toggle('is-highlighted', i === activeIndex);
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === activeIndex);
        dot.setAttribute('aria-pressed', String(i === activeIndex));
      });
    }

    prevBtn?.addEventListener('click', () => updateCarousel(activeIndex - 1));
    nextBtn?.addEventListener('click', () => updateCarousel(activeIndex + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => updateCarousel(i)));

    updateCarousel(0);
  }

  /* --------------------------------------------------------------------------
     Project Category Filtering
     -------------------------------------------------------------------------- */
  function initProjectFiltering() {
    const filterBar = document.getElementById('project-filters');
    const grid = document.getElementById('projects-grid');
    if (!filterBar || !grid) return;

    const buttons = Array.from(filterBar.querySelectorAll('.filter-btn'));
    const cards = Array.from(grid.querySelectorAll('.project-card'));
    const statusText = document.getElementById('project-filter-count');

    function applyFilter(category) {
      let visibleCount = 0;
      cards.forEach((card) => {
        const cardCat = card.dataset.category || '';
        const match = category === 'all' || cardCat === category;
        card.hidden = !match;
        if (match) visibleCount += 1;
      });

      buttons.forEach((btn) => {
        const active = btn.dataset.filter === category;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      if (statusText) {
        statusText.textContent = `Showing ${visibleCount} illustrative demo ${visibleCount === 1 ? 'project' : 'projects'}`;
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all'));
    });

    applyFilter('all');
  }

  /* --------------------------------------------------------------------------
     Project Detail Modal
     -------------------------------------------------------------------------- */
  function initProjectModal() {
    const triggers = document.querySelectorAll('[data-project-id]');
    if (!triggers.length) return;

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.id = 'project-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'project-modal-title');
    modal.innerHTML = `
      <div class="modal-dialog">
        <button type="button" class="modal-close" aria-label="Close project details">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div class="modal-body" id="project-modal-body"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const modalBody = document.getElementById('project-modal-body');
    const closeBtn = modal.querySelector('.modal-close');
    let lastFocused = null;

    function closeModal() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
      lastFocused?.focus();
    }

    function openModal(projectId) {
      const data = PROJECTS_DATA[projectId];
      if (!data || !modalBody) return;

      const specsHtml = Object.entries(data.specs)
        .map(([k, v]) => `<div class="modal-spec-item"><span>${k}</span><strong>${v}</strong></div>`)
        .join('');

      const scopeHtml = data.scope
        .map((item) => `<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg><span>${item}</span></li>`)
        .join('');

      modalBody.innerHTML = `
        <div class="modal-header-grid">
          <figure class="media-frame ratio-3-4">
            <img src="${resolveUrl(data.image)}" alt="${escapeHtml(data.alt)}" width="382" height="512">
          </figure>
          <div>
            <span class="card-category">${data.category} &bull; Illustrative Demo</span>
            <h2 id="project-modal-title" style="margin-bottom: 0.5rem;">${data.title}</h2>
            <p>${data.summary}</p>
          </div>
        </div>
        <div class="modal-specs">${specsHtml}</div>
        <h3 style="font-size: 1.05rem;">Illustrative Scope of Work</h3>
        <ul class="check-list">${scopeHtml}</ul>
        <div style="display:flex; flex-wrap:wrap; gap:0.75rem;">
          <a class="btn btn-primary" href="${resolveUrl('request-quote.html')}">Request a Similar Quote</a>
          <a class="btn btn-outline-dark" href="${resolveUrl('contact.html')}">Discuss Requirements</a>
        </div>
      `;

      lastFocused = document.activeElement;
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        openModal(btn.dataset.projectId);
      });
    });

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     Forms Validation, File Upload & Demo Confirmation
     -------------------------------------------------------------------------- */
  function initForms() {
    const forms = document.querySelectorAll('form[data-demo-form]');
    if (!forms.length) return;

    const ALLOWED_EXTS = ['.pdf', '.dwg', '.dxf', '.step', '.stp', '.iges', '.igs', '.png', '.jpg', '.jpeg'];
    const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

    forms.forEach((form) => {
      const fileInput = form.querySelector('input[type="file"]');
      const filePreview = form.querySelector('.file-preview');
      const fileNameEl = form.querySelector('.file-preview-name');
      const fileClearBtn = form.querySelector('.file-clear-btn');
      const statusEl = form.querySelector('.form-status');

      if (fileInput && filePreview && fileNameEl) {
        fileInput.addEventListener('change', () => {
          const errorEl = form.querySelector(`[data-error-for="${fileInput.id}"]`);
          if (errorEl) errorEl.textContent = '';
          fileInput.classList.remove('is-invalid');

          const file = fileInput.files?.[0];
          if (!file) {
            filePreview.classList.remove('visible');
            return;
          }

          const lowerName = file.name.toLowerCase();
          const validExt = ALLOWED_EXTS.some((ext) => lowerName.endsWith(ext));

          if (!validExt) {
            if (errorEl) {
              errorEl.textContent = `Unsupported file format. Allowed: ${ALLOWED_EXTS.join(', ')}`;
            }
            fileInput.classList.add('is-invalid');
            fileInput.value = '';
            filePreview.classList.remove('visible');
            return;
          }

          if (file.size > MAX_FILE_BYTES) {
            if (errorEl) {
              errorEl.textContent = 'File exceeds the 10 MB demo upload limit.';
            }
            fileInput.classList.add('is-invalid');
            fileInput.value = '';
            filePreview.classList.remove('visible');
            return;
          }

          const sizeKB = Math.max(1, Math.round(file.size / 1024));
          fileNameEl.textContent = `${file.name} (${sizeKB} KB)`;
          filePreview.classList.add('visible');
        });

        fileClearBtn?.addEventListener('click', () => {
          fileInput.value = '';
          filePreview.classList.remove('visible');
          const errorEl = form.querySelector(`[data-error-for="${fileInput.id}"]`);
          if (errorEl) errorEl.textContent = '';
        });
      }

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (statusEl) {
          statusEl.className = 'form-status';
          statusEl.innerHTML = '';
        }

        let firstInvalid = null;
        let isValid = true;
        const fields = Array.from(form.querySelectorAll('input:not([type="file"]), select, textarea'));

        fields.forEach((field) => {
          const errorEl = form.querySelector(`[data-error-for="${field.id}"]`);
          const value = field.value.trim();
          let message = '';

          if (field.hasAttribute('required') && !value) {
            message = 'This field is required.';
          } else if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
            if (!emailRegex.test(value)) {
              message = 'Please enter a valid email address.';
            }
          } else if (field.type === 'tel' && value) {
            const digits = value.replace(/\D/g, '');
            if (digits.length < 7) {
              message = 'Please enter a valid phone number (at least 7 digits).';
            }
          }

          if (message) {
            isValid = false;
            field.classList.add('is-invalid');
            field.setAttribute('aria-invalid', 'true');
            if (errorEl) errorEl.textContent = message;
            if (!firstInvalid) firstInvalid = field;
          } else {
            field.classList.remove('is-invalid');
            field.removeAttribute('aria-invalid');
            if (errorEl) errorEl.textContent = '';
          }
        });

        if (!isValid) {
          firstInvalid?.focus();
          if (statusEl) {
            statusEl.className = 'form-status error visible';
            statusEl.innerHTML = '<strong>Please check the highlighted fields.</strong>All required project and contact fields must be completed accurately.';
          }
          return;
        }

        const nameVal = form.querySelector('[name="fullName"]')?.value.trim() || 'Customer';
        const serviceVal = form.querySelector('[name="service"]')?.value.trim() || 'General Fabrication';
        const fileName = fileInput?.files?.[0]?.name;
        const formKind = form.dataset.demoForm === 'quote' ? 'Quotation Request' : 'Enquiry';

        if (statusEl) {
          statusEl.className = 'form-status success visible';
          statusEl.innerHTML = `
            <strong>Demo ${formKind} Preview Confirmed</strong>
            Thank you, ${escapeHtml(nameVal)}. Your demo ${formKind.toLowerCase()} for <em>${escapeHtml(serviceVal)}</em>${fileName ? ` (with reference file: <code>${escapeHtml(fileName)}</code>)` : ''} passed frontend validation.
            <br><small><strong>Demonstration Notice:</strong> This is a showcase website. No message or quotation request has actually been sent to ABC Fabrication.</small>
          `;
          statusEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }

        form.reset();
        if (filePreview) filePreview.classList.remove('visible');
      });
    });
  }

  function escapeHtml(str) {
    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  /* --------------------------------------------------------------------------
     Initialize Everything on DOM Ready
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initBackToTop();
    initScrollReveal();
    initTestimonialCarousel();
    initProjectFiltering();
    initProjectModal();
    initForms();
  });
})();
