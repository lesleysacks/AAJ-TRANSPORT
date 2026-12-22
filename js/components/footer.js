/**
 * AAJ TRANSPORT — FOOTER COMPONENT
 * Renders consistent 4-column footer, contact placeholders, disclaimers, and links.
 */

(function() {
  function getRelPath(targetPath) {
    const p = window.location.pathname;
    const isSub = p.includes('/pages/') || p.includes('/portal/') || p.includes('/dashboard/') || p.includes('/tests/');
    if (isSub) {
      if (targetPath === 'index.html') return '../index.html';
      if (targetPath.startsWith('pages/')) return '../' + targetPath;
      if (targetPath.startsWith('portal/')) return '../' + targetPath;
      if (targetPath.startsWith('dashboard/')) return '../' + targetPath;
      if (targetPath.startsWith('assets/')) return '../' + targetPath;
      return '../' + targetPath;
    }
    return targetPath;
  }

  async function initFooter() {
    const footerPlaceholder = document.getElementById('site-footer-placeholder');
    if (!footerPlaceholder) return;

    let biz = null;
    try {
      biz = await AppConfig.getBusinessProfile();
    } catch (e) {
      console.warn('[Footer] Could not load business profile:', e);
    }

    if (!biz) {
      biz = {
        name: "AAJ Transport",
        tagline: "Learn. Drive. Move Forward.",
        phoneDisplay: "+27 21 872 0000 (To be confirmed)",
        phoneRaw: "+27218720000",
        whatsappUrl: "https://wa.me/27843252262",
        whatsappDisplay: "+27 84 325 2262",
        email: "info@aajtransport.co.za",
        address: "Central Paarl Training Depot, Western Cape, 7646",
        city: "Paarl",
        province: "Western Cape",
        hoursSummary: "Mon – Fri: 07:30 – 17:30 | Sat: 08:00 – 14:00"
      };
    }

    footerPlaceholder.innerHTML = `
      <footer class="site-footer">
        <div class="container container-wide">
          <div class="footer-disclaimer-box">
            <strong>CLIENT DEMONSTRATION NOTICE:</strong> This website is an interactive frontend MVP demonstration developed for ${biz.name}, ${biz.city}, ${biz.province}. All prices, telephone numbers, routes, and operational booking submissions are simulated prototypes pending formal client confirmation and Django backend integration.
          </div>

          <div class="footer-top">
            <!-- Brand Column -->
            <div class="footer-col footer-brand">
              <a href="${getRelPath('index.html')}" class="brand-link" style="margin-bottom: 1rem;">
                <img src="${getRelPath('assets/images/logo.svg')}" alt="${biz.name} Logo" class="brand-logo-img" />
                <div class="brand-text">
                  <span class="brand-name">${biz.name.toUpperCase()}</span>
                  <span class="brand-tagline" style="color:var(--gold);">${biz.tagline}</span>
                </div>
              </a>
              <p>
                Premier South African transport and professional driving academy based in ${biz.city}, ${biz.province}. Specializing in heavy-vehicle commercial licensing (Code 10 & Code 14) and safe daily school shuttle operations.
              </p>
              <div style="margin-top:1.25rem;">
                <span class="badge badge-gold">${biz.city} & Cape Winelands</span>
              </div>
            </div>

            <!-- Driving Academy Links -->
            <div class="footer-col">
              <h4>Driving Academy</h4>
              <ul class="footer-links">
                <li><a href="${getRelPath('pages/driving-academy.html')}">Academy Overview</a></li>
                <li><a href="${getRelPath('pages/code-8.html')}">Code 8 (Light Motor Vehicles)</a></li>
                <li><a href="${getRelPath('pages/code-10.html')}">Code 10 (4 Confirmed Trucks)</a></li>
                <li><a href="${getRelPath('pages/code-14.html')}">Code 14 (Heavy Articulated)</a></li>
                <li><a href="${getRelPath('pages/lesson-packages.html')}">Lesson Packages & Pricing</a></li>
                <li><a href="${getRelPath('pages/fleet.html')}">Our Fleet Showcase</a></li>
                <li><a href="${getRelPath('pages/instructors.html')}">K53 Certified Instructors</a></li>
              </ul>
            </div>

            <!-- School Transport & Info -->
            <div class="footer-col">
              <h4>School Transport & Info</h4>
              <ul class="footer-links">
                <li><a href="${getRelPath('pages/school-transport.html')}">AAJ School Transport</a></li>
                <li><a href="${getRelPath('pages/school-transport.html')}#parent-enquiry">Parent Shuttle Enquiry</a></li>
                <li><a href="${getRelPath('pages/about.html')}">About ${biz.name}</a></li>
                <li><a href="${getRelPath('pages/faq.html')}">Frequently Asked Questions</a></li>
                <li><a href="${getRelPath('portal/index.html')}">Customer Portal Preview</a></li>
                <li><a href="${getRelPath('dashboard/index.html')}">Management Dashboard Demo</a></li>
              </ul>
            </div>

            <!-- Contact & Office -->
            <div class="footer-col">
              <h4>${biz.city} Depot & Contact</h4>
              <div class="footer-contact-item">
                <span>📍</span>
                <span data-biz="address">${biz.address}</span>
              </div>
              <div class="footer-contact-item">
                <span>📞</span>
                <a href="tel:${biz.phoneRaw}" data-biz="phone" data-biz-link="phone" style="color:inherit;">${biz.phoneDisplay}</a>
              </div>
              <div class="footer-contact-item">
                <span>💬</span>
                <a href="${biz.whatsappUrl}" target="_blank" data-biz="whatsapp" data-biz-link="whatsapp" style="color:var(--gold);">${biz.whatsappDisplay}</a>
              </div>
              <div class="footer-contact-item">
                <span>✉️</span>
                <a href="mailto:${biz.email}" data-biz="email" data-biz-link="email" style="color:inherit;">${biz.email}</a>
              </div>
              <div class="footer-contact-item">
                <span>🕒</span>
                <span data-biz="hours">${biz.hoursSummary}</span>
              </div>
            </div>
          </div>

          <!-- Bottom Bar -->
          <div class="footer-bottom">
            <div>
              &copy; ${new Date().getFullYear()} ${biz.name}. All rights reserved. ${biz.city}, ${biz.province}, South Africa.
            </div>
            <div>
              Demonstration MVP Prototype • Prepared by InterSacks Digital
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  document.addEventListener('DOMContentLoaded', initFooter);
})();
