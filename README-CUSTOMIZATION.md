# 🚀 Multi-Business Customization Guide

This platform is engineered with a **centralized JSON architecture** that allows you to rebrand, repurpose, and customize the entire website for **any service, transport, logistics, or academy business in under 10 minutes**—without modifying core CSS or JavaScript logic.

---

## 📁 The Data Architecture (`data/` Directory)

All dynamic content, colors, contact details, services, packages, and navigation menus are driven by JSON files located in the `data/` folder:

| File | Purpose | What You Can Customize |
|---|---|---|
| `data/business.json` | **Primary Brand & Contact Config** | Business name, taglines, phone, WhatsApp, address, office hours, and **theme colors**. |
| `data/business.template.json` | **Blank Starter Template** | Clean template ready to duplicate for a new client/business. |
| `data/navigation.json` | **Header & Navigation Menus** | Top announcement banner, main menu links, dropdown sub-items, and CTA action buttons. |
| `data/services.json` | **Core Service Offerings** | Service categories, badges, key features, pricing hints, and target links. |
| `data/packages.json` | **Pricing & Lesson Packages** | Bundles, hourly rates, discount tags, what's included, and recommendation badges. |
| `data/fleet.json` | **Fleet Registry** | Vehicle names, categories (Code 8, 10, 14, Bus), registration specs, transmission, capacity. |
| `data/instructors.json` | **Team / Staff Profiles** | Instructor names, accreditations, languages, experience, and profile photos. |

---

## ⚡ 5-Minute Quick Start: Onboarding a New Business

### Step 1: Set Brand Identity & Colors (`data/business.json`)

Open `data/business.json` and replace the placeholder fields with your client's details.

```json
{
  "name": "Cape Coastal Couriers",
  "legalName": "Cape Coastal Logistics (Pty) Ltd",
  "registrationNumber": "2024/123456/07",
  "tagline": "Fast, Reliable Freight Across the Western Cape",
  "contact": {
    "phone": "+27 21 555 0199",
    "whatsapp": "+27 82 555 0199",
    "email": "info@capecoastal.co.za",
    "address": "Unit 4, Industrial Park, Cape Town",
    "coordinates": { "lat": -33.9249, "lng": 18.4241 }
  },
  "theme": {
    "primaryColor": "#0F2942",
    "primaryDark": "#081624",
    "accentColor": "#E28743",
    "accentLight": "#FBF1E8",
    "accentDark": "#B85D1A"
  }
}
```

> **Dynamic Theming in Action:**  
> The site's `applyDynamicTheme()` function automatically reads `theme.primaryColor` and `theme.accentColor` and applies them globally to headers, hero gradients, buttons, borders, badges, and accents. **No CSS recompilation required!**

---

### Step 2: Configure Navigation & Header (`data/navigation.json`)

Control the top banner, logo link, navbar menu, dropdowns, and header buttons:

```json
{
  "brand": {
    "name": "Cape Coastal Couriers",
    "tagline": "Express Logistics & Freight",
    "logo": "assets/images/logo.svg",
    "homeUrl": "index.html"
  },
  "topBanner": {
    "badge": "NEW",
    "text": "Same-day delivery now available across Cape Town & Winelands",
    "ctaText": "View Rates →",
    "ctaUrl": "pages/lesson-packages.html"
  },
  "navLinks": [
    { "id": "home", "label": "Home", "url": "index.html" },
    {
      "id": "services",
      "label": "Services",
      "url": "pages/driving-academy.html",
      "dropdown": [
        { "label": "Express Courier", "url": "pages/code-8.html", "description": "Door-to-door small parcels" },
        { "label": "Pallet Freight", "url": "pages/code-10.html", "description": "Medium truck regional transport" },
        { "label": "Full Truckload", "url": "pages/code-14.html", "description": "Heavy articulated container haulage" }
      ]
    },
    { "id": "fleet", "label": "Our Fleet", "url": "pages/fleet.html" },
    { "id": "contact", "label": "Contact", "url": "pages/contact.html" }
  ],
  "actions": [
    { "id": "quote", "label": "REQUEST A QUOTE", "url": "pages/book-a-lesson.html", "type": "primary-button" }
  ]
}
```

- **Dropdowns**: Add items inside `dropdown: [...]` for multi-level navigation.
- **Top Banner**: Remove `topBanner` (set to `null`) to hide the announcement banner on live production sites.
- **Responsive Drawer**: Mobile and tablet devices automatically render these links inside the off-canvas drawer with collapsible accordion submenus.

---

### Step 3: Update Services & Fleet (`data/services.json` & `data/fleet.json`)

1. **Services (`data/services.json`)**:
   - Customize each service card title, description, badge (e.g. `"POPULAR"`, `"BEST SELLER"`), feature bullet points, and pricing text.
2. **Fleet (`data/fleet.json`)**:
   - List the business's vehicles (e.g. 1-Ton Bakkie, 4-Ton Dropside, 8-Ton Tautliner, Superlink).
   - Provide vehicle specifications (transmission, payload, registration, license requirements).
   - Point `image` to custom SVG or photo files in `assets/images/`.

---

### Step 4: Swap Logos & Graphics (`assets/images/`)

1. **Brand Logo**:
   - Replace `assets/images/logo.svg` with your client's SVG logo, or `assets/images/logo.jpg` with their raster logo.
2. **Hero Background**:
   - Replace `assets/images/hero-paarl.svg` with an image matching the new location or service.
3. **Vehicle Images**:
   - Add new vehicle photos to `assets/images/` and update paths in `data/fleet.json`.

---

## 📱 Responsive & Mobile-First Features

- **Breakpoint at 1024px**: Ensures tablets (e.g., iPad portrait and landscape) get a spacious, uncluttered experience via the off-canvas mobile drawer.
- **Animated Hamburger Icon**: 3-bar morphing icon with smooth CSS transform into an "X".
- **Accordion Submenus**: Nested dropdowns expand and collapse smoothly with 44px touch targets.
- **Sticky Glassmorphism Header**: Translucent frosted glass effect (`backdrop-filter: blur(14px)`) ensures branding stays accessible during scrolls.
- **Swipe-friendly Horizontal Stepper**: Multi-step booking wizards remain accessible on 320px screen widths.

---

## 🛠️ Testing & Verification

Run the built-in automated test suite to ensure all JSON data is valid and all page links resolve:

```bash
# 1. Verify JSON schemas, required files, and brand standards
node tests/verify-all.js

# 2. Verify all internal HTML links and anchor references
node tests/check-links.js
```

---

## 🌐 How to Run Locally

### Option A: Using Node.js (Recommended)
```bash
node server.js
```
Then open: **http://localhost:3000**

### Option B: Using Python
```bash
python -m http.server 3000
```
Then open: **http://localhost:3000**

### Option C: VS Code / Cursor Live Server Extension
Right-click `index.html` and select **"Open with Live Server"**.

---

## 🚀 Deployment Options

Because this is a pure modern frontend codebase (HTML5, CSS3, ES6+), it can be deployed instantly to:

1. **Vercel / Netlify**: Connect the GitHub repository; zero build command required; publish directory is `.`.
2. **GitHub Pages**: Go to Repository Settings → Pages → Deploy from branch `/main` root.
3. **AWS S3 + CloudFront / Cloudflare Pages**: Upload repository files directly.
4. **Future Python / Django Integration**:
   - When the client is ready for Phase 2 (Django backend), the mock `js/services/bookingService.js` and `AppConfig.loadData()` calls can be pointed directly at Django REST Framework endpoints (e.g. `/api/v1/fleet/`, `/api/v1/bookings/`) with zero changes to the UI layer.
