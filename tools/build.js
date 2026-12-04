// Run: node tools/build.js , regenerates every HTML page. Not needed to view the site.
const L = require('./lib');
require('./public'); require('./portal');
const { page, registry, hero, sec } = L;
const groups = {};
registry.forEach(r => (groups[r.group] = groups[r.group] || []).push(r));
const body = hero('Sitemap', 'Every page in this prototype', 'The main guide for reviewers. Use "Switch role" (bottom-right) to move between views.') +
  sec(Object.keys(groups).map(g => `<h2>${g.split('|').pop()}${g.includes('|') ? '' : ''}</h2><ul>${groups[g].map(r => `<li><a href="${r.file}"><strong>${r.title}</strong></a>: ${r.desc} <code>${r.file}</code></li>`).join('')}</ul>`).join(''), 'sitemap');
page('sitemap.html', 'Sitemap', 'This page.', 'Public site', body);
console.log(registry.length + ' pages written');
