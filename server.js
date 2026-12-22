/**
 * AAJ TRANSPORT — ZERO-DEPENDENCY LOCAL WEB SERVER
 * Runs with standard Node.js without any npm install needed.
 * Serves static HTML, CSS, JS, JSON, and SVG assets with proper MIME headers.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
  // Normalize URL and resolve index.html
  let safePath = path.normalize(decodeURI(req.url.split('?')[0])).replace(/^(\.\.[\/\\])+/, '');
  if (safePath === '/' || safePath === '\\') {
    safePath = '/index.html';
  }

  let filePath = path.join(PUBLIC_DIR, safePath);

  // If path is a directory, look for index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=UTF-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head><title>404 Not Found | AAJ Transport</title></head>
        <body style="font-family:sans-serif; background:#142B45; color:#F5F6F7; padding:3rem; text-align:center;">
          <h1 style="color:#C6A15B;">404 — Page Not Found</h1>
          <p>The requested file <code>${safePath}</code> was not found.</p>
          <a href="/" style="color:#C6A15B; font-weight:bold;">Return to AAJ Transport Home</a>
        </body>
        </html>
      `);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log('\n======================================================');
  console.log('   AAJ TRANSPORT WEBSITE MVP — LOCAL DEMO SERVER      ');
  console.log('======================================================');
  console.log(`\n  🚀 Website running at: http://localhost:${PORT}/`);
  console.log(`  📊 Management Dashboard: http://localhost:${PORT}/dashboard/`);
  console.log(`  👤 Customer Portal:      http://localhost:${PORT}/portal/`);
  console.log(`  🧪 Test Suite:          http://localhost:${PORT}/tests/test-runner.html`);
  console.log('\n  Press Ctrl+C to stop the server.\n');
});
