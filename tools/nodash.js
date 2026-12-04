// One-off: strips em dashes from source files. Run: node tools/nodash.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const files = ['README.md', 'js/app.js', 'css/styles.css', 'tools/lib.js', 'tools/public.js', 'tools/portal.js', 'tools/build.js', 'tools/check.js', 'data/listings.js', 'data/users.js', 'data/deals.js', 'data/valuation.js', 'server.js', '404.html'];
for (const f of files) {
  const p = path.join(root, f);
  let s = fs.readFileSync(p, 'utf8'), before = (s.match(/—/g) || []).length;
  s = s.replace(/AED —/g, 'AED TBC')
    .replace(/Prototype template — for/g, 'Prototype template: for')
    .replace(/ — MICS Prototype/g, ' | MICS Prototype')
    .replace(/(['"`>])—(['"`<])/g, '$1-$2')
    .replace(/ — /g, ', ')
    .replace(/—/g, '-');
  fs.writeFileSync(p, s);
  if (before) console.log(f, before);
}
