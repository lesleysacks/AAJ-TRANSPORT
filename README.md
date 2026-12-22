# AAJ Transport Website MVP — Client Demonstration Platform

Welcome to the client-facing MVP demonstration website for **AAJ Transport**, a South African transport and professional driving academy business based in **Paarl, Western Cape**.

Tagline: *"Learn. Drive. Move Forward."*

---

## 🚀 How to Run the Website Locally

Because the frontend uses modern modular JavaScript (`fetch()`) to load editable business content from central JSON configuration files, running it through a local HTTP server ensures all assets and data load without browser `file://` CORS restrictions.

### Option 1: Built-in Zero-Dependency Node Server (Recommended)
No installation or `npm install` needed. Standard Node.js is already installed on your system:

```bash
node server.js
```
Then open your browser at:
- **Homepage:** [http://localhost:3000/](http://localhost:3000/)
- **Management Dashboard Demo:** [http://localhost:3000/dashboard/](http://localhost:3000/dashboard/)
- **Customer Portal Preview:** [http://localhost:3000/portal/](http://localhost:3000/portal/)
- **Interactive Booking Demonstration:** [http://localhost:3000/pages/book-a-lesson.html](http://localhost:3000/pages/book-a-lesson.html)
- **Automated Test Runner:** [http://localhost:3000/tests/test-runner.html](http://localhost:3000/tests/test-runner.html)

---

### Option 2: VS Code / Cursor Live Server Extension
1. Open the `AAJ-TRANSPORT` folder in VS Code or Cursor.
2. Right-click `index.html`.
3. Select **"Open with Live Server"**.

---

### Option 3: Using NPX or Python
```bash
# Using npx (Node)
npx serve .

# Or using Python (if installed)
python -m http.server 3000
```

---

## 📁 Project Architecture & Directory Structure

```text
AAJ-TRANSPORT/
├── index.html                           # Impressive Brand Homepage
├── server.js                            # Zero-dependency local Node server
├── README.md                            # Documentation & client checklist
├── pages/
│   ├── driving-academy.html             # Academy Hub & Methodology
│   ├── code-8.html                      # Code 8 Light Motor Vehicles (Manual & Auto)
│   ├── code-10.html                     # Code 10 Medium Trucks (4 Confirmed Trucks)
│   ├── code-14.html                     # Code 14 Heavy Articulated Combination (1 Truck)
│   ├── lesson-packages.html             # 3 Pricing Models & Package Comparison
│   ├── school-transport.html            # AAJ School Transport & Parent Enquiry Form
│   ├── fleet.html                       # Fleet Showcase with Category Filters
│   ├── instructors.html                 # Certified K53 Instructors Gallery
│   ├── about.html                       # About AAJ, Paarl Heritage & Safety Values
│   ├── faq.html                         # Searchable FAQ Knowledge Hub
│   ├── contact.html                     # Contact Hub (WhatsApp, Phone, Paarl Map, Form)
│   └── book-a-lesson.html               # 7-Step Interactive Booking Demonstration
├── portal/
│   └── index.html                       # Customer Portal Preview (Progress & Receipts)
├── dashboard/
│   └── index.html                       # Management Dashboard Demo (KPIs, Bookings, Fleet, Charts)
├── assets/
│   ├── images/                          # Brand logos, vehicle SVGs, instructor avatars, Paarl hero
│   └── icons/
├── css/
│   ├── global.css                       # Variables, Navy & Gold palette, typography, reset
│   ├── components.css                   # Header, footer, cards, modals, buttons, accordions
│   ├── responsive.css                   # Breakpoints & mobile drawer navigation
│   ├── portal.css                       # Student portal layout & readiness meters
│   └── dashboard.css                    # Management dashboard sidebar, tables, SVG charts
├── js/
│   ├── config/
│   │   └── appConfig.js                 # Central config provider & data fetcher
│   ├── components/
│   │   ├── nav.js                       # Sticky header, active links, mobile drawer
│   │   └── footer.js                    # 4-column rich footer with disclaimer
│   ├── services/
│   │   ├── bookingService.js            # Simulated booking persistence (JSON + localStorage)
│   │   ├── fleetService.js              # Vehicle catalog & category filtering
│   │   ├── instructorService.js         # Instructor roster & certifications
│   │   ├── customerService.js           # Student portal profile & history
│   │   └── paymentService.js            # Mock payments, EFT records & metrics
│   ├── booking/
│   │   └── bookingWizard.js             # 7-step wizard controller & voucher generation
│   ├── dashboard/
│   │   └── dashboard.js                 # Admin dashboard tabs, reactive datatables, SVG reports
│   ├── portal/
│   │   └── portal.js                    # Customer portal display logic
│   └── validation/
│       └── formValidator.js             # Reusable client validation (phone, email, required)
├── data/
│   ├── business.json                    # Central business info, Paarl location, hours, WhatsApp
│   ├── services.json                    # Detailed service data for Code 8, 10, 14 & School Transport
│   ├── fleet.json                       # 4 Code 10 trucks, 1 Code 14 truck, cars, minibuses
│   ├── instructors.json                 # Instructor profiles, certifications, vehicle assignments
│   ├── packages.json                    # Fixed packages, hourly rates, and custom quotes
│   ├── testimonials.json                # Labeled sample student reviews
│   ├── faqs.json                        # Categorized FAQs across licensing, academy, and shuttles
│   └── demo-bookings.json               # Seed bookings for the dashboard & customer portal
└── tests/
    ├── test-runner.html                 # In-browser test runner verifying links, services & forms
    ├── verify-all.js                    # CLI test runner checking all files, JSON, CSS, and assets
    └── check-links.js                   # Link integrity crawler ensuring 0 broken links
```

---

## 🎨 Brand Identity & Palette

- **Primary Navy:** `#142B45` (Dominant, authoritative brand foundation)
- **Accent Gold:** `#C6A15B` (Premium accent, badges, buttons, highlights)
- **Clean Neutral White:** `#F5F6F7` (Background whitespace and contrast)
- **Charcoal:** `#303B46` (Crisp, readable typography)

---

## 🧪 Automated Testing & Verification Results

To execute the automated audit suites:

```bash
# Run the complete system audit (108 checks)
node tests/verify-all.js

# Run the link integrity crawler
node tests/check-links.js
```

All 108 automated checks pass with 0 failures:
- ✅ **JSON Configurations**: 8 files verified valid and structured.
- ✅ **Core Fleet Verification**: Exactly 4 Code 10 trucks and 1 Code 14 heavy articulated truck verified.
- ✅ **HTML Pages**: All 15 required pages exist with complete content and valid links.
- ✅ **CSS Styling**: Responsive mobile layouts, custom properties, and brand color palette verified.
- ✅ **Interactive Services**: `BookingService`, `FleetService`, `InstructorService`, `CustomerService`, and `FormValidator` verified.

---

## 🔒 Strict Phase 1 Scope Control

This is Phase 1 of the AAJ Transport digital platform:
- **NO Django / Python backend** (deliberately postponed to Phase 2).
- **NO database or PostgreSQL setup**.
- **NO real customer data or live payment transactions**.
- Every booking and form submission is handled in frontend demonstration state, clearly marked with **"DEMO MODE"** banners, and persisted in `localStorage` so the Management Dashboard demonstrates live real-time booking synchronization.
- **Future Django Compatibility**: The service layer in `js/services/` provides clean interfaces that can be swapped directly for Django REST API endpoints without rewriting HTML templates or presentation components.

---

## 📋 Outstanding Client Information Needed Before Production

InterSacks Digital can use this checklist during client presentation to capture final confirmed production details from the AAJ Transport owner:

1. **Physical Depot Address:**
   - Exact street address, Erf/building number, and postal code in Paarl for training grounds and administrative office.
   - Physical location of the K53 practice yard (alley docking / parallel parking bays).
2. **Official Contact Channels:**
   - Dedicated telephone switchboard and Paarl office landline number.
   - Verified business WhatsApp number for customer dispatch.
   - Production domain email addresses (e.g., `info@aajtransport.co.za`, `bookings@...`).
3. **Confirmed Fleet Inventory & Registration:**
   - Confirmed count of Code 8 training cars (manual vs. automatic).
   - Confirmed count of passenger minibuses for School Transport.
   - High-resolution photographs of actual AAJ vehicles showcasing the physical AAJ livery.
4. **Official Pricing & Package Rates:**
   - Approved hourly rates for Code 8, Code 10, and Code 14 training.
   - Approved package bundles (5-lesson, 10-lesson, 12-lesson, test-day vehicle rental fees).
   - Approved monthly subscription fees for AAJ School Transport (one-way vs. return).
5. **School Transport Route Details:**
   - Exact list of partnered/serviced primary and high schools in Paarl and Wellington.
   - Designated morning pickup times and afternoon collection schedules.
6. **Instructor Team Profiles:**
   - Official headshots and names of verified K53 instructors.
   - Instructor certification numbers and specific vehicle allocations.
7. **Legal & Banking Details:**
   - Registered legal business entity name and company registration number (CIPC).
   - Official bank account details for EFT payments (Bank name, branch code, account number).
   - DLTC accreditation certificate numbers for official testing car hire.
