// Zero-dependency local server with clean routes: /marketplace, /seller/, /seller/dashboard all work.
// Run: node server.js   (then open http://localhost:3000). Listens on 127.0.0.1 only.
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = process.env.PORT || 3000;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.json': 'application/json' };
const isFile = p => fs.existsSync(p) && fs.statSync(p).isFile();
function resolve(urlPath) {
  let dec;
  try { dec = decodeURIComponent(urlPath); } catch (e) { return null; }
  if (dec.includes('\0') || dec.includes('\\') || dec.split('/').some(s => s.startsWith('.'))) return null; // no backslashes, dotfiles or ".."
  const p = path.join(ROOT, dec), rel = path.relative(ROOT, p);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
  for (const c of [p, p + '.html', path.join(p, 'index.html'), path.join(p, 'dashboard.html')]) if (isFile(c)) return c;
  return null;
}
http.createServer((req, res) => {
  try {
    const f = resolve(req.url.split('?')[0]);
    if (!f) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(fs.readFileSync(path.join(ROOT, '404.html'))); }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
    fs.createReadStream(f).on('error', () => res.destroy()).pipe(res);
  } catch (e) { res.writeHead(500); res.end('Server error'); }
}).listen(PORT, '127.0.0.1', () => console.log('MICS prototype on http://localhost:' + PORT));
