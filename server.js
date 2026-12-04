// Zero-dependency local server with clean routes: /marketplace, /seller/, /seller/dashboard all work.
// Run: node server.js   (then open http://localhost:3000)
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname, PORT = process.env.PORT || 3000;
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.json': 'application/json' };
const isFile = p => fs.existsSync(p) && fs.statSync(p).isFile();
function resolve(urlPath) {
  const p = path.normalize(path.join(ROOT, decodeURIComponent(urlPath)));
  if (!p.startsWith(ROOT)) return null;
  for (const c of [p, p + '.html', path.join(p, 'index.html'), path.join(p, 'dashboard.html')]) if (isFile(c)) return c;
  return null;
}
http.createServer((req, res) => {
  const f = resolve(req.url.split('?')[0]);
  if (!f) { res.writeHead(404, { 'Content-Type': 'text/html' }); return res.end(fs.readFileSync(path.join(ROOT, '404.html'))); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, () => console.log('MICS prototype on http://localhost:' + PORT));
