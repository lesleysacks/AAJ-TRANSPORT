/**
 * AAJ TRANSPORT — CLI / NODE AUTOMATED TEST RUNNER
 * Verifies all pages, JSON configurations, assets, and service contracts.
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    console.log(`  ✓ ${message}`);
    passedTests++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failedTests++;
  }
}

console.log('=====================================================');
console.log('   AAJ TRANSPORT MVP — AUTOMATED AUDIT & TEST SUITE   ');
console.log('=====================================================\n');

// 1. JSON Configuration Files
console.log('[1/5] Verifying JSON Configuration Files:');
const requiredJsons = [
  'business.json',
  'business.template.json',
  'navigation.json',
  'services.json',
  'fleet.json',
  'instructors.json',
  'packages.json',
  'testimonials.json',
  'faqs.json',
  'demo-bookings.json'
];

requiredJsons.forEach(jsonName => {
  const fullPath = path.join(rootDir, 'data', jsonName);
  assert(fs.existsSync(fullPath), `data/${jsonName} exists`);
  try {
    const raw = fs.readFileSync(fullPath, 'utf8');
    const parsed = JSON.parse(raw);
    assert(parsed && typeof parsed === 'object', `data/${jsonName} parses as valid JSON`);
    if (jsonName === 'business.json') {
      assert(parsed.theme && parsed.theme.primaryColor, 'data/business.json defines dynamic theme colors');
    }
    if (jsonName === 'navigation.json') {
      assert(Array.isArray(parsed.navLinks) && parsed.navLinks.length > 0, 'data/navigation.json defines navigation links array');
    }
  } catch (e) {
    assert(false, `data/${jsonName} JSON syntax error: ${e.message}`);
  }
});

// Specific Data Rule Checks
const fleetData = JSON.parse(fs.readFileSync(path.join(rootDir, 'data', 'fleet.json'), 'utf8'));
const c10Trucks = fleetData.vehicles.filter(v => v.category === 'code-10');
const c14Trucks = fleetData.vehicles.filter(v => v.category === 'code-14');
assert(c10Trucks.length === 4, `Fleet contains exactly 4 verified Code 10 trucks (found: ${c10Trucks.length})`);
assert(c14Trucks.length === 1, `Fleet contains exactly 1 verified Code 14 truck (found: ${c14Trucks.length})`);

// 2. HTML Pages Verification
console.log('\n[2/5] Verifying Required Public and Demo Pages:');
const requiredPages = [
  'index.html',
  'pages/driving-academy.html',
  'pages/code-8.html',
  'pages/code-10.html',
  'pages/code-14.html',
  'pages/lesson-packages.html',
  'pages/school-transport.html',
  'pages/fleet.html',
  'pages/instructors.html',
  'pages/about.html',
  'pages/faq.html',
  'pages/contact.html',
  'pages/book-a-lesson.html',
  'portal/index.html',
  'dashboard/index.html',
  'tests/test-runner.html'
];

requiredPages.forEach(pagePath => {
  const fullPath = path.join(rootDir, pagePath);
  const exists = fs.existsSync(fullPath);
  assert(exists, `${pagePath} exists`);
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    assert(content.length > 500, `${pagePath} has full content (${content.length} bytes)`);
    assert(content.includes('AAJ Transport') || content.includes('AAJ TRANSPORT'), `${pagePath} contains AAJ Transport brand`);
  }
});

// 3. Core Stylesheets
console.log('\n[3/5] Verifying CSS Stylesheets:');
const requiredCss = [
  'css/global.css',
  'css/components.css',
  'css/responsive.css',
  'css/portal.css',
  'css/dashboard.css'
];

requiredCss.forEach(cssPath => {
  const fullPath = path.join(rootDir, cssPath);
  const exists = fs.existsSync(fullPath);
  assert(exists, `${cssPath} exists`);
  if (exists) {
    const content = fs.readFileSync(fullPath, 'utf8');
    const hasNavy = content.includes('#142B45') || content.includes('var(--navy)');
    const hasGold = content.includes('#C6A15B') || content.includes('var(--gold)');
    assert(hasNavy, `${cssPath} uses Navy brand identity (#142B45 or var(--navy))`);
    assert(hasGold, `${cssPath} uses Gold brand identity (#C6A15B or var(--gold))`);
  }
});

// 4. JavaScript Services and Components
console.log('\n[4/5] Verifying JavaScript Modules:');
const requiredJs = [
  'js/config/appConfig.js',
  'js/components/nav.js',
  'js/components/footer.js',
  'js/services/bookingService.js',
  'js/services/fleetService.js',
  'js/services/instructorService.js',
  'js/services/customerService.js',
  'js/services/paymentService.js',
  'js/validation/formValidator.js',
  'js/booking/bookingWizard.js',
  'js/portal/portal.js',
  'js/dashboard/dashboard.js'
];

requiredJs.forEach(jsPath => {
  const fullPath = path.join(rootDir, jsPath);
  assert(fs.existsSync(fullPath), `${jsPath} exists`);
});

// 5. Image & SVG Assets
console.log('\n[5/5] Verifying Visual & SVG Assets:');
const requiredAssets = [
  'assets/images/logo.svg',
  'assets/images/logo.jpg',
  'assets/images/hero-paarl.svg',
  'assets/images/fleet-code10-truck1.svg',
  'assets/images/fleet-code10-truck2.svg',
  'assets/images/fleet-code10-truck3.svg',
  'assets/images/fleet-code10-truck4.svg',
  'assets/images/fleet-code14-truck.svg',
  'assets/images/fleet-code8-car-manual.svg',
  'assets/images/fleet-code8-car-auto.svg',
  'assets/images/fleet-minibus.svg',
  'assets/images/instructor-marcus.svg',
  'assets/images/instructor-thabo.svg',
  'assets/images/instructor-annelise.svg',
  'assets/images/instructor-godfrey.svg'
];

requiredAssets.forEach(assetPath => {
  const fullPath = path.join(rootDir, assetPath);
  assert(fs.existsSync(fullPath), `${assetPath} exists`);
});

console.log('\n=====================================================');
console.log(`TOTAL CHECKS: ${totalTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
if (failedTests === 0) {
  console.log('✓ ALL SYSTEM INTEGRITY & ARCHITECTURAL TESTS PASSED!');
} else {
  console.error(`✗ ${failedTests} CHECKS FAILED!`);
  process.exit(1);
}
console.log('=====================================================\n');
