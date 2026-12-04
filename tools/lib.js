// Dev-time page generator helpers. Output is plain static HTML; no build step is needed to view the site.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const registry = []; // {file, title, desc, group}

function page(file, title, desc, group, body) {
  const role = group === 'Public site' ? 'public' : group.split('|')[0];
  const up = '../'.repeat(file.split('/').length - 1);
  registry.push({ file, title, desc, group });
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} | MICS Prototype</title><meta name="robots" content="noindex">
<link rel="stylesheet" href="${up}css/styles.css">
<script src="${up}assets/vendor/lucide.min.js"></script>
</head><body data-role="${role}">
<main id="main">
${body}
</main>
<script src="${up}data/valuation.js"></script><script src="${up}data/listings.js"></script><script src="${up}data/users.js"></script><script src="${up}data/deals.js"></script>
<script src="${up}js/app.js"></script>
</body></html>`;
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// ---- components ----
const ico = n => `<span class="ico"><i data-lucide="${n}"></i></span>`;
const pl = (tip = 'This feature is illustrated only and will be built later.') => `<span class="tag-planned" title="${tip}" tabindex="0">Planned feature</span>`;
const badge = (t, c = '') => `<span class="badge ${c}">${t}</span>`;
const sample = '<span class="sample">Sample</span>';
const hero = (eyebrow, title, lead) => `<section class="page-head"><div class="container"><div class="eyebrow">${eyebrow}</div><h1>${title}</h1><hr class="rule"><p class="lead">${lead}</p></div></section>`;
const sec = (inner, cls = '') => `<section class="section ${cls}"><div class="container">${inner}</div></section>`;
const secHead = (eyebrow, title, lead = '', center = false) => `<div class="${center ? 'center' : ''}" style="margin-bottom:32px"><div class="eyebrow">${eyebrow}</div><h2>${title}</h2><hr class="rule">${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;
const grid = (n, items) => `<div class="grid g${n}">${items.join('')}</div>`;
const card = (title, text, icon = '') => `<div class="card">${icon ? ico(icon) : ''}<h3 style="margin-top:${icon ? 16 : 0}px">${title}</h3><p style="margin:0">${text}</p></div>`;
const numCard = (n, title, text) => `<div class="card"><span class="step-num">${n}</span><h3>${title}</h3><p style="margin:0">${text}</p></div>`;
const stat = (n, l) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`;
const ph = label => `<div class="ph">Image: ${label}</div>`;
const tbl = (heads, rows) => `<div class="tbl-wrap"><table><thead><tr>${heads.map(h => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const bar = (l, v, max) => `<div class="bar"><span>${l}</span><i><b style="width:${v / max * 100}%"></b></i><span>${v} / ${max}</span></div>`;
const gauge = (v, size = '') => `<div class="gauge" style="--v:${v}"><div><b>${v}</b><small>of 100</small></div></div>`;
const field = (label, input = 'text', extra = '') => {
  const id = 'f' + Math.random().toString(36).slice(2, 7);
  const ctl = Array.isArray(input) ? `<select id="${id}" ${extra}>${input.map(o => `<option>${o}</option>`).join('')}</select>` : input === 'textarea' ? `<textarea id="${id}" ${extra}></textarea>` : `<input id="${id}" type="${input}" ${extra}>`;
  return `<div class="field"><label for="${id}">${label}</label>${ctl}</div>`;
};
const form = (fields, btn = 'Save', msg = 'Saved (sample, nothing was stored).', o = {}) => `<form data-dummy="${msg}"${o.next ? ` data-next="${o.next}"` : ''}${o.go ? ` data-go="${o.go}"` : ''}${o.reset ? ' data-reset' : ''}><div class="form-grid">${fields.join('')}</div><button class="btn red" type="submit">${btn}</button></form>`;
const modal = (id, title, inner, o = {}) => `<div class="modal" id="${id}" role="dialog" aria-modal="true" aria-label="${title}" data-msg="${o.msg || 'Done (sample).'}" data-done="${o.done || 'Requested'}"><div class="box"><h3>${title}</h3>${inner}<div class="btn-row" style="margin-top:16px"><button class="btn red" data-confirm>${o.cta || 'Confirm'}</button><button class="btn ghost" data-close>Cancel</button></div></div></div>`;
const checks = items => `<div class="checks">${items.map(i => `<label><input type="checkbox"${Array.isArray(i) && i[1] ? ' checked' : ''}>${Array.isArray(i) ? i[0] : i}</label>`).join('')}</div>`;
const timeline = (items, now) => `<ol class="timeline">${items.map((t, i) => `<li class="${i < now ? 'done' : i === now ? 'now' : ''}"><strong>${t}</strong><span class="muted">${i < now ? 'Completed' : i === now ? 'In progress' : 'Upcoming'}</span></li>`).join('')}</ol>`;
const tabs = (arr, panels) => `<div><div class="tabs" data-tabs role="tablist">${arr.map(([k, l]) => `<button role="tab" data-tab="${k}">${l}</button>`).join('')}</div>${panels.map(([k, h]) => `<div data-panel="${k}">${h}</div>`).join('')}</div>`;
const ptitle = (t, sub = '', actions = '') => `<div class="panel-title"><div><h1 style="margin:0">${t}</h1>${sub ? `<p class="muted" style="margin:4px 0 0">${sub}</p>` : ''}</div><div class="btn-row">${actions}</div></div><div style="height:24px"></div>`;
const kpi = arr => `<div class="kpi">${arr.map(([v, l]) => `<div class="card"><b>${v}</b><span>${l}</span></div>`).join('')}</div>`;
const btn = (t, cls = '', extra = '') => `<button class="btn sm ${cls}" ${extra}>${t}</button>`;
const tbtn = (t, msg, cls = '', done = '', extra = '') => `<button class="btn sm ${cls}" data-toast="${msg}"${done ? ` data-done="${done}"` : ''} ${extra}>${t}</button>`;
// approve/decline pair that greys the row out
const decide = (a = ['Approve', 'Approved'], b = ['Decline', 'Declined']) => [a, b].map((x, i) => tbtn(x[0], x[1] + ' (sample).', i ? 'bad' : 'ok', x[1], 'data-row')).join(' ');
const chat = (who, other) => `<div class="chat"><div class="list"><div class="on"><strong>${other}</strong><br><span class="muted">Re: Sample business, 2h ago</span></div><div><strong>MICS Support</strong><br><span class="muted">Welcome to the portal</span></div></div><div class="msgs"><div class="bubble">Hello, thank you for the update. Could you confirm the timeline?</div><div class="bubble me">Of course. We expect to share the documents this week.</div><div class="bubble">Great, we will review and revert.</div><div style="margin-top:auto"><form data-dummy="Messaging is a planned feature, nothing was sent." style="display:flex;gap:8px"><input aria-label="Message" placeholder="Type a message"><button class="btn navy">Send</button></form><p class="muted" style="margin:8px 0 0">${pl('Real-time secure messaging between deal parties.')} ${sample}</p></div></div></div>`;

module.exports = { modal, decide, page, registry, ROOT, ico, pl, badge, sample, hero, sec, secHead, grid, card, numCard, stat, ph, tbl, bar, gauge, field, form, checks, timeline, tabs, ptitle, kpi, btn, tbtn, chat };
