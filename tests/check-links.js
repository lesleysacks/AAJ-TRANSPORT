/**
 * AAJ TRANSPORT — LINK AND ASSET CRAWLER
 * Parses all 15 HTML files, resolves relative href/src links against disk,
 * and ensures 100% link integrity with 0 dead links.
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');

const htmlFiles = [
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
  'dashboard/index.html'
];

let totalLinksChecked = 0;
let brokenLinks = 0;

console.log('--- Checking all HTML file links & assets ---');

htmlFiles.forEach(file => {
  const filePath = path.join(rootDir, file);
  const dir = path.dirname(filePath);
  const content = fs.readFileSync(filePath, 'utf8');

  // Match href and src attributes
  const regex = /(?:href|src)=["']([^"']+)["']/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    let target = match[1];

    // Skip template literals inside JS blocks
    if (target.includes('${')) {
      continue;
    }

    // Skip anchor-only, external schemes, tel, mailto, javascript
    if (target.startsWith('#') || target.startsWith('http://') || target.startsWith('https://') || target.startsWith('tel:') || target.startsWith('mailto:') || target.startsWith('javascript:')) {
      continue;
    }

    // Strip hash or query params if any
    const cleanTarget = target.split('#')[0].split('?')[0];
    if (!cleanTarget) continue;

    const resolved = path.resolve(dir, cleanTarget);
    totalLinksChecked++;

    if (!fs.existsSync(resolved)) {
      console.error(`  ✗ BROKEN LINK in ${file}: "${target}" -> "${resolved}"`);
      brokenLinks++;
    }
  }
});

console.log(`\nChecked ${totalLinksChecked} links across ${htmlFiles.length} pages.`);
if (brokenLinks === 0) {
  console.log('✓ 100% OF REFERENCED LINKS & ASSETS RESOLVE SUCCESSFULLY ON DISK!');
} else {
  console.error(`✗ ${brokenLinks} BROKEN LINKS DETECTED!`);
  process.exit(1);
}
