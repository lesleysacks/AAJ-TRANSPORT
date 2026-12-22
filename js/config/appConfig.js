/**
 * AAJ TRANSPORT — CENTRAL APP CONFIGURATION & DYNAMIC THEME ENGINE
 * Decoupled data provider supporting local JSON, dynamic theming, and future Django REST API endpoints.
 */

const AppConfig = {
  appName: "AAJ Transport Website MVP",
  version: "1.1.0",
  apiBaseUrl: null, // Future Django REST API endpoint, e.g., "/api/v1/"
  isDemoMode: true,

  // Path resolution relative to site root or sub-pages
  getBasePath() {
    const path = window.location.pathname;
    if (path.includes('/pages/') || path.includes('/portal/') || path.includes('/dashboard/') || path.includes('/tests/')) {
      return '../';
    }
    return './';
  },

  // Central fetch with cache and fallback
  _cache: {},

  async loadData(jsonFileName) {
    if (this._cache[jsonFileName]) {
      return this._cache[jsonFileName];
    }
    const basePath = this.getBasePath();
    // Use cache-busting query parameter so file modifications on disk reload immediately
    const url = `${basePath}data/${jsonFileName}?v=${Date.now()}`;
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Failed to load ${url}: ${response.statusText}`);
      }
      const data = await response.json();
      this._cache[jsonFileName] = data;
      return data;
    } catch (err) {
      console.warn(`[AppConfig] Could not fetch ${url}, checking built-in fallback:`, err);
      return this.getFallback(jsonFileName);
    }
  },

  // Normalizes business data supporting both nested company.contact and flat schemas
  normalizeBusinessData(data) {
    if (!data || typeof data !== 'object') data = {};
    const c = data.company || {};
    const ct = c.contact || data.contact || {};
    const loc = c.location || data.location || {};

    const name = c.name || data.name || "AAJ Transport";
    const shortName = c.shortName || data.shortName || name;
    const tagline = c.tagline || data.tagline || "Learn. Drive. Move Forward.";

    // WhatsApp formatting (handles URLs like https://wa.me/... or raw numbers like 0843252262 / +27843252262)
    let rawWa = ct.whatsapp || data.whatsapp || "https://wa.me/27843252262";
    let whatsappUrl = "";
    let whatsappDisplay = ct.whatsappDisplay || data.whatsappDisplay || "";
    
    if (typeof rawWa === 'string') {
      if (rawWa.startsWith('http://') || rawWa.startsWith('https://')) {
        whatsappUrl = rawWa;
        const digits = rawWa.replace(/[^0-9]/g, '');
        if (!whatsappDisplay && digits) {
          whatsappDisplay = digits.length >= 11 
            ? `+${digits.slice(0, 2)} ${digits.slice(2, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`
            : `+${digits}`;
        }
      } else {
        const cleanDigits = rawWa.replace(/[^0-9]/g, '');
        const intlDigits = cleanDigits.startsWith('0') ? '27' + cleanDigits.slice(1) : cleanDigits;
        whatsappUrl = `https://wa.me/${intlDigits}`;
        if (!whatsappDisplay) {
          whatsappDisplay = rawWa;
        }
      }
    }
    if (!whatsappDisplay) whatsappDisplay = "Chat on WhatsApp";

    // Phone formatting
    const phoneDisplay = ct.phoneDisplay || ct.phonePlaceholder || data.phone || "+27 21 872 0000";
    const phoneRaw = phoneDisplay.replace(/[^0-9+]/g, '');

    // Email
    const email = ct.emailPlaceholder || ct.supportEmail || data.email || "info@aajtransport.co.za";

    // Address & Location
    const address = loc.addressPlaceholder || loc.address || data.address || "Central Paarl Depot & Training Grounds, Western Cape, 7646";
    const city = loc.city || data.city || "Paarl";
    const region = loc.region || data.region || "Cape Winelands";
    const province = loc.province || data.province || "Western Cape";

    // Operating Hours
    const hoursObj = ct.hours || data.hours || {};
    const hoursSummary = typeof hoursObj === 'string'
      ? hoursObj
      : `${hoursObj.weekdays || 'Mon–Fri: 07:30–17:30'} | ${hoursObj.saturday || 'Sat: 08:00–14:00'}`;

    return {
      name,
      shortName,
      tagline,
      phoneDisplay,
      phoneRaw,
      whatsappUrl,
      whatsappDisplay,
      email,
      address,
      city,
      region,
      province,
      hours: hoursObj,
      hoursSummary,
      theme: data.theme || {}
    };
  },

  async getBusinessProfile() {
    const raw = await this.loadData('business.json');
    return this.normalizeBusinessData(raw);
  },

  // Dynamic Theming: Reads theme block from business.json and injects CSS custom properties
  async applyDynamicTheme() {
    try {
      const biz = await this.getBusinessProfile();
      if (biz && biz.theme) {
        const t = biz.theme;
        const root = document.documentElement;
        if (t.primaryColor) root.style.setProperty('--navy', t.primaryColor);
        if (t.primaryDark) root.style.setProperty('--navy-dark', t.primaryDark);
        if (t.primaryLight) root.style.setProperty('--navy-light', t.primaryLight);
        if (t.accentColor) {
          root.style.setProperty('--gold', t.accentColor);
          root.style.setProperty('--gold-border', `${t.accentColor}55`);
          root.style.setProperty('--gold-tint', `${t.accentColor}1F`);
        }
        if (t.accentLight) root.style.setProperty('--gold-light', t.accentLight);
        if (t.accentDark) root.style.setProperty('--gold-dark', t.accentDark);
        if (t.backgroundColor) root.style.setProperty('--white', t.backgroundColor);
        if (t.surfaceColor) root.style.setProperty('--white-pure', t.surfaceColor);
        if (t.textColor) root.style.setProperty('--charcoal', t.textColor);
        if (t.fontFamily) root.style.setProperty('--font-sans', t.fontFamily);
      }
    } catch (e) {
      console.warn('[AppConfig] Error applying dynamic theme:', e);
    }
  },

  // Central Dynamic Data Binder: updates DOM elements across ANY page from business.json
  async applyBusinessData() {
    try {
      const biz = await this.getBusinessProfile();
      if (!biz) return;

      // 1. Update text nodes with data-biz
      document.querySelectorAll('[data-biz="name"]').forEach(el => { el.textContent = biz.name; });
      document.querySelectorAll('[data-biz="tagline"]').forEach(el => { el.textContent = biz.tagline; });
      document.querySelectorAll('[data-biz="phone"]').forEach(el => { el.textContent = biz.phoneDisplay; });
      document.querySelectorAll('[data-biz="whatsapp"]').forEach(el => { el.textContent = biz.whatsappDisplay; });
      document.querySelectorAll('[data-biz="email"]').forEach(el => { el.textContent = biz.email; });
      document.querySelectorAll('[data-biz="address"]').forEach(el => { el.textContent = biz.address; });
      document.querySelectorAll('[data-biz="hours"]').forEach(el => { el.textContent = biz.hoursSummary; });
      document.querySelectorAll('[data-biz="city"]').forEach(el => { el.textContent = biz.city; });

      // 2. Update brand text
      document.querySelectorAll('.brand-name').forEach(el => {
        el.textContent = biz.name.toUpperCase();
      });

      // 3. Update WhatsApp links across the entire page (cards, buttons, nav)
      document.querySelectorAll('a[href*="wa.me"], [data-biz-link="whatsapp"]').forEach(el => {
        const oldHref = el.getAttribute('href') || '';
        if (oldHref.includes('?text=')) {
          const query = oldHref.split('?text=')[1];
          const baseUrl = biz.whatsappUrl.split('?')[0];
          el.setAttribute('href', `${baseUrl}?text=${query}`);
        } else {
          el.setAttribute('href', biz.whatsappUrl);
        }
      });

      // 4. Update Telephone links and text
      document.querySelectorAll('a[href^="tel:"], [data-biz-link="phone"]').forEach(el => {
        el.setAttribute('href', `tel:${biz.phoneRaw}`);
      });
      const phoneDisp = document.getElementById('contact-phone-display');
      if (phoneDisp) phoneDisp.textContent = biz.phoneDisplay;

      // 5. Update WhatsApp displays on contact page
      const waDisp = document.getElementById('contact-whatsapp-display');
      if (waDisp) waDisp.textContent = biz.whatsappDisplay;

      // 6. Update Email links and text
      document.querySelectorAll('a[href^="mailto:"], [data-biz-link="email"]').forEach(el => {
        el.setAttribute('href', `mailto:${biz.email}?subject=${encodeURIComponent(biz.name + ' Enquiry')}`);
      });
      const emailDisp = document.getElementById('contact-email-display');
      if (emailDisp) emailDisp.textContent = biz.email;

      // 7. Update address on contact page
      const addrDisp = document.getElementById('contact-address-display');
      if (addrDisp) addrDisp.textContent = biz.address;

      console.log(`[AppConfig] Business data applied: ${biz.name} | WhatsApp: ${biz.whatsappUrl} | Phone: ${biz.phoneDisplay}`);
    } catch (err) {
      console.warn('[AppConfig] Error applying business data:', err);
    }
  },

  async init() {
    await this.applyDynamicTheme();
    await this.applyBusinessData();
  },

  getFallback(jsonFileName) {
    if (jsonFileName === 'business.json') {
      return {
        theme: {
          primaryColor: "#142B45",
          primaryDark: "#0a1828",
          primaryLight: "#1f3e62",
          accentColor: "#C6A15B",
          accentLight: "#dfc285",
          accentDark: "#a8843e",
          backgroundColor: "#F5F6F7",
          surfaceColor: "#FFFFFF",
          textColor: "#303B46"
        },
        company: {
          name: "AAJ Transport",
          shortName: "AAJ",
          tagline: "Learn. Drive. Move Forward.",
          location: {
            city: "Paarl",
            region: "Cape Winelands",
            province: "Western Cape",
            addressPlaceholder: "Central Paarl Depot, Western Cape"
          },
          contact: {
            phonePlaceholder: "+27 (0)21 872 0000",
            phoneDisplay: "+27 21 872 0000 (To be confirmed)",
            mobilePlaceholder: "+27 (0)82 000 0000",
            whatsapp: "https://wa.me/27843252262",
            whatsappDisplay: "+27 84 325 2262",
            emailPlaceholder: "info@aajtransport.co.za",
            hours: {
              weekdays: "Monday – Friday: 07:30 – 17:30",
              saturday: "Saturday: 08:00 – 14:00"
            }
          }
        }
      };
    }
    return {};
  }
};

// Automatically apply dynamic theme and business data when DOM is ready
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      AppConfig.init();
    });
  } else {
    AppConfig.init();
  }
}

window.AppConfig = AppConfig;
