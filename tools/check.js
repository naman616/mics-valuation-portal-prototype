// Run: node tools/check.js, checks calculator sanity, page links, sidebar menu links, banned words.
const fs = require('fs'), path = require('path'), assert = require('assert');
const V = require('../data/valuation');
const r = V.estimate({ sector: 'fnb', revenue: 3e6, profit: 7e5, years: 6, licence: 'mainland' });
assert(r.low < r.mid && r.mid < r.high && r.score > 0 && r.score <= 100, 'estimate sane');
const root = path.join(__dirname, '..');
let bad = 0, n = 0;
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (['tools', 'node_modules', 'assets'].includes(f.name)) continue;
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) {
      n++;
      const h = fs.readFileSync(p, 'utf8');
      for (const m of h.matchAll(/(?:href|src)="([^"#?]+)/g)) {
        if (/^(https?:|mailto:|tel:|\/)/.test(m[1])) continue;
        if (!fs.existsSync(path.resolve(path.dirname(p), m[1]))) { console.log('BROKEN', path.relative(root, p), m[1]); bad++; }
      }
      const txt = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ');
      for (const w of txt.match(/\b(live|beta|launch\w*)\b/gi) || []) console.log('WORD', path.relative(root, p), w);
    }
  }
})(root);
const A = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
let k = 0;
for (const m of A.matchAll(/^\s+(seller|buyer|advisor|admin|partner): \[(.*)\]/gm))
  for (const e of m[2].matchAll(/\['([a-z-]+)/g)) {
    k++;
    if (!fs.existsSync(path.join(root, m[1], e[1] + '.html'))) { console.log('MENU BROKEN', m[1], e[1]); bad++; }
  }
console.log(`${n} pages, ${k} menu links checked, ${bad} broken`);
process.exit(bad ? 1 : 0);
