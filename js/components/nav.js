/**
 * AAJ TRANSPORT — ADVANCED RESPONSIVE NAVIGATION COMPONENT
 * Dynamically rendered from data/navigation.json.
 * Features glassmorphism header, animated morphing hamburger icon,
 * touch-friendly mobile drawer with accordion submenus, and keyboard accessibility.
 */

(function() {
  function getRelPath(targetPath) {
    if (!targetPath) return '#';
    if (targetPath.startsWith('http://') || targetPath.startsWith('https://') || targetPath.startsWith('tel:') || targetPath.startsWith('mailto:') || targetPath.startsWith('#')) {
      return targetPath;
    }
    const p = window.location.pathname;
    const isSub = p.includes('/pages/') || p.includes('/portal/') || p.includes('/dashboard/') || p.includes('/tests/');
    if (isSub) {
      if (targetPath === 'index.html') return '../index.html';
      if (targetPath.startsWith('pages/') || targetPath.startsWith('portal/') || targetPath.startsWith('dashboard/') || targetPath.startsWith('assets/')) {
        return '../' + targetPath;
      }
      return '../' + targetPath;
    }
    return targetPath;
  }

  function isLinkActive(url) {
    const currentPath = window.location.pathname;
    const cleanUrl = url.split('#')[0].split('?')[0];

    if (cleanUrl === 'index.html' || cleanUrl === '/' || cleanUrl === '') {
      return currentPath.endsWith('/') || currentPath.endsWith('index.html') && !currentPath.includes('dashboard') && !currentPath.includes('portal');
    }

    const filename = cleanUrl.split('/').pop();
    return currentPath.includes(filename);
  }

  async function initNavigation() {
    const headerPlaceholder = document.getElementById('site-header-placeholder');
    if (!headerPlaceholder) return;

    let navConfig = null;
    let biz = null;
    try {
      navConfig = await AppConfig.loadData('navigation.json');
    } catch (e) {
      console.warn('[Navigation] Could not load navigation.json, using fallback:', e);
    }
    try {
      biz = await AppConfig.getBusinessProfile();
    } catch (e) {
      console.warn('[Navigation] Could not load business profile:', e);
    }

    // Default fallback config if fetch is restricted
    if (!navConfig || !navConfig.navLinks) {
      navConfig = {
        brand: {
          logo: "assets/images/logo.svg",
          name: biz ? biz.name.toUpperCase() : "AAJ TRANSPORT",
          tagline: biz ? biz.tagline : "Learn. Drive. Move Forward.",
          homeUrl: "index.html"
        },
        topBanner: {
          badge: "DEMO MODE",
          text: `${biz ? biz.name : 'AAJ Transport'} Client MVP Presentation • ${biz ? biz.city : 'Paarl'}, ${biz ? biz.province : 'Western Cape'}`,
          ctaText: "Open Management Dashboard Demo →",
          ctaUrl: "dashboard/index.html"
        },
        navLinks: [
          { id: "home", label: "Home", url: "index.html" },
          {
            id: "driving-academy",
            label: "Driving Academy",
            url: "pages/driving-academy.html",
            dropdown: [
              { label: "Academy Overview", url: "pages/driving-academy.html", description: "K53 Training Methodology & Paarl Grounds" },
              { label: "Code 8 Training", url: "pages/code-8.html", description: "Light Motor Vehicles (Manual & Auto)" },
              { label: "Code 10 Training", url: "pages/code-10.html", description: "Medium Trucks (4 Confirmed Fleet Units)" },
              { label: "Code 14 Training", url: "pages/code-14.html", description: "Heavy Articulated Truck & Semi-Trailer" },
              { label: "Lesson Packages & Rates", url: "pages/lesson-packages.html", description: "Fixed Bundles & Custom Quotes" }
            ]
          },
          { id: "school-transport", label: "School Transport", url: "pages/school-transport.html" },
          { id: "fleet", label: "Our Fleet", url: "pages/fleet.html" },
          { id: "instructors", label: "Instructors", url: "pages/instructors.html" },
          { id: "about", label: "About", url: "pages/about.html" },
          { id: "faq", label: "FAQ", url: "pages/faq.html" },
          { id: "contact", label: "Contact", url: "pages/contact.html" }
        ],
        actions: [
          { id: "portal", label: "Portal Preview", url: "portal/index.html", type: "demo-pill" },
          { id: "book", label: "BOOK A LESSON", url: "pages/book-a-lesson.html", type: "primary-button" }
        ]
      };
    }

    // Override brand from business.json if configured
    const brand = navConfig.brand || {};
    if (biz) {
      if (biz.name) brand.name = biz.name.toUpperCase();
      if (biz.tagline) brand.tagline = biz.tagline;
    }

    // Render HTML
    const banner = navConfig.topBanner ? `
      <div class="demo-banner">
        <span class="demo-pill">${navConfig.topBanner.badge}</span>
        <span>${navConfig.topBanner.text}</span>
        <a href="${getRelPath(navConfig.topBanner.ctaUrl)}">${navConfig.topBanner.ctaText}</a>
      </div>
    ` : '';

    const brand = navConfig.brand || {};
    const navLinksHtml = navConfig.navLinks.map(item => {
      if (item.dropdown && item.dropdown.length > 0) {
        const isChildActive = item.dropdown.some(sub => isLinkActive(sub.url));
        return `
          <li class="nav-item dropdown-trigger">
            <a href="${getRelPath(item.url)}" class="nav-link ${isChildActive ? 'active' : ''}" aria-haspopup="true" aria-expanded="false">
              ${item.label}
              <svg class="dropdown-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </a>
            <ul class="dropdown-menu">
              ${item.dropdown.map(sub => `
                <li class="dropdown-item">
                  <a href="${getRelPath(sub.url)}" class="${isLinkActive(sub.url) ? 'active' : ''}">
                    ${sub.label}
                    ${sub.description ? `<span class="item-desc">${sub.description}</span>` : ''}
                  </a>
                </li>
              `).join('')}
            </ul>
          </li>
        `;
      } else {
        return `
          <li class="nav-item">
            <a href="${getRelPath(item.url)}" class="nav-link ${isLinkActive(item.url) ? 'active' : ''}">${item.label}</a>
          </li>
        `;
      }
    }).join('');

    const actionsHtml = (navConfig.actions || []).map(act => {
      if (act.type === 'primary-button') {
        return `<a href="${getRelPath(act.url)}" class="btn btn-primary btn-sm">${act.label}</a>`;
      } else {
        return `<a href="${getRelPath(act.url)}" class="nav-demo-link">${act.label}</a>`;
      }
    }).join('');

    // Mobile Drawer Links with Accordion logic
    const mobileLinksHtml = navConfig.navLinks.map((item, idx) => {
      if (item.dropdown && item.dropdown.length > 0) {
        const isChildActive = item.dropdown.some(sub => isLinkActive(sub.url));
        return `
          <li class="mobile-nav-item has-accordion ${isChildActive ? 'expanded' : ''}">
            <div class="mobile-accordion-toggle" data-target="drawer-acc-${idx}">
              <a href="${getRelPath(item.url)}" class="mobile-parent-link ${isChildActive ? 'active' : ''}">${item.label}</a>
              <button class="accordion-expand-btn" aria-label="Toggle ${item.label} Submenu" type="button">
                <svg class="accordion-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </button>
            </div>
            <ul class="mobile-submenu" id="drawer-acc-${idx}" style="${isChildActive ? 'max-height: 500px;' : 'max-height: 0px;'}">
              ${item.dropdown.map(sub => `
                <li>
                  <a href="${getRelPath(sub.url)}" class="${isLinkActive(sub.url) ? 'active' : ''}">
                    ${sub.label}
                  </a>
                </li>
              `).join('')}
            </ul>
          </li>
        `;
      } else {
        return `
          <li class="mobile-nav-item">
            <a href="${getRelPath(item.url)}" class="${isLinkActive(item.url) ? 'active' : ''}">${item.label}</a>
          </li>
        `;
      }
    }).join('');

    headerPlaceholder.innerHTML = `
      ${banner}
      <header class="site-header" id="site-header">
        <div class="header-container">
          <!-- Logo Brand -->
          <a href="${getRelPath(brand.homeUrl || 'index.html')}" class="brand-link" title="${brand.name} Homepage">
            <img src="${getRelPath(brand.logo || 'assets/images/logo.svg')}" alt="${brand.name} Logo" class="brand-logo-img" />
            <div class="brand-text">
              <span class="brand-name">${brand.name}</span>
              <span class="brand-tagline">${brand.tagline}</span>
            </div>
          </a>

          <!-- Desktop Navigation -->
          <nav class="desktop-nav-wrap" aria-label="Main Navigation">
            <ul class="nav-menu">
              ${navLinksHtml}
            </ul>
          </nav>

          <!-- Desktop Action Buttons -->
          <div class="header-actions">
            ${actionsHtml}
          </div>

          <!-- Animated Hamburger Mobile Toggle -->
          <button class="mobile-toggle" id="mobile-menu-toggle" aria-label="Open Navigation Menu" aria-expanded="false" aria-controls="mobile-nav-drawer">
            <div class="hamburger-box">
              <span class="hamburger-bar bar-1"></span>
              <span class="hamburger-bar bar-2"></span>
              <span class="hamburger-bar bar-3"></span>
            </div>
          </button>
        </div>
      </header>

      <!-- Mobile Navigation Drawer -->
      <div class="mobile-nav-overlay" id="mobile-nav-overlay"></div>
      <aside class="mobile-nav-drawer" id="mobile-nav-drawer" aria-label="Mobile Menu" aria-hidden="true">
        <div class="mobile-drawer-header">
          <div class="brand-text">
            <span class="brand-name">${brand.name}</span>
            <span class="brand-tagline">${biz ? `${biz.city}, ${biz.province}` : 'Paarl, Western Cape'}</span>
          </div>
          <button class="mobile-drawer-close" id="mobile-drawer-close" aria-label="Close Menu">&times;</button>
        </div>

        <nav class="mobile-drawer-nav">
          <ul class="mobile-nav-links">
            ${mobileLinksHtml}
          </ul>
        </nav>

        <div class="mobile-drawer-footer">
          <a href="${getRelPath('pages/book-a-lesson.html')}" class="btn btn-primary btn-block">BOOK A DRIVING LESSON</a>
          <div class="mobile-drawer-actions-grid">
            <a href="${biz ? biz.whatsappUrl : 'https://wa.me/27843252262'}" target="_blank" class="btn btn-outline-navy btn-sm" style="flex:1;">WhatsApp</a>
            <a href="${getRelPath('portal/index.html')}" class="btn btn-navy btn-sm" style="flex:1;">Portal</a>
          </div>
          <a href="${getRelPath('dashboard/index.html')}" class="mobile-dash-link">Management Dashboard Demo →</a>
        </div>
      </aside>
    `;

    bindNavEventListeners();
  }

  function bindNavEventListeners() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-drawer-close');
    const overlay = document.getElementById('mobile-nav-overlay');
    const drawer = document.getElementById('mobile-nav-drawer');

    function openDrawer() {
      if (!drawer) return;
      drawer.classList.add('active');
      drawer.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.classList.add('active');
      if (toggleBtn) {
        toggleBtn.classList.add('is-active');
        toggleBtn.setAttribute('aria-expanded', 'true');
      }
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove('active');
      drawer.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('active');
      if (toggleBtn) {
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
      document.body.style.overflow = '';
    }

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        if (drawer.classList.contains('active')) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (overlay) overlay.addEventListener('click', closeDrawer);

    // Escape key listener to close drawer
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer && drawer.classList.contains('active')) {
        closeDrawer();
      }
    });

    // Mobile Accordion expand/collapse
    const toggles = document.querySelectorAll('.mobile-accordion-toggle');
    toggles.forEach(toggle => {
      const parentItem = toggle.closest('.mobile-nav-item');
      const expandBtn = toggle.querySelector('.accordion-expand-btn');
      const submenu = parentItem ? parentItem.querySelector('.mobile-submenu') : null;

      if (expandBtn && submenu) {
        expandBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const isExpanded = parentItem.classList.contains('expanded');

          if (isExpanded) {
            parentItem.classList.remove('expanded');
            submenu.style.maxHeight = '0px';
          } else {
            parentItem.classList.add('expanded');
            submenu.style.maxHeight = submenu.scrollHeight + 'px';
          }
        });
      }
    });

    // Sticky shadow effect
    window.addEventListener('scroll', () => {
      const header = document.getElementById('site-header');
      if (header) {
        if (window.scrollY > 15) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
      }
    });
  }

  document.addEventListener('DOMContentLoaded', initNavigation);
})();
