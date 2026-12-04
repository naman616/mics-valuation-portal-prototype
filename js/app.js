/* MICS prototype, shared behaviour. Plain JS, no build step. All data is dummy. */
(function () {
  var BASE = new URL('../', document.currentScript.src).href;
  var ROLE = document.body.dataset.role || 'public';
  var FILE = (function () { var f = location.pathname.split('/').pop(); if (!f) return /\/(seller|buyer|advisor|admin|partner)\/$/.test(location.pathname) ? 'dashboard.html' : 'index.html'; return /\.html$/.test(f) ? f : f + '.html'; })();
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var store = {
    get: function (k, d) { try { var v = sessionStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  var ic = function (n) { return '<i data-lucide="' + n + '"></i>'; };
  var aed = function (n) { return n >= 1e6 ? 'AED ' + (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : 'AED ' + Math.round(n / 1000) + 'K'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var toast = function (msg) { var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 2600); };

  var PUBLIC_NAV = [['how-it-works.html', 'How it works'], ['marketplace.html', 'Marketplace'], ['sellers.html', 'For sellers'], ['buyers.html', 'For buyers'], ['pricing.html', 'Pricing'], ['about.html', 'About MICS'], ['contact.html', 'Contact']];
  var MENUS = {
    seller: [['dashboard', 'Dashboard', 'layout-dashboard'], ['valuation', 'My valuation', 'gauge'], ['listing-edit', 'Create / edit listing', 'file-pen'], ['data-room', 'Data room', 'folder-lock'], ['requests', 'Buyer requests', 'user-check'], ['offers', 'Offers', 'scale'], ['deal', 'Deal tracker', 'route'], ['messages', 'Messages', 'message-square'], ['profile', 'Profile & KYB', 'building-2'], ['profile#settings', 'Settings', 'settings']],
    buyer: [['dashboard', 'Dashboard', 'layout-dashboard'], ['verification', 'Verification', 'shield-check'], ['criteria', 'Acquisition criteria', 'sliders-horizontal'], ['browse', 'Browse & matches', 'search'], ['saved', 'Saved listings', 'bookmark'], ['ndas', 'NDAs', 'file-signature'], ['business', 'Business detail', 'briefcase'], ['offer', 'Make an offer', 'hand-coins'], ['due-diligence', 'Due diligence', 'list-checks'], ['deal', 'Deal & escrow', 'route'], ['messages', 'Messages', 'message-square'], ['profile', 'Profile & settings', 'settings']],
    advisor: [['dashboard', 'Dashboard', 'layout-dashboard'], ['clients', 'Clients', 'users'], ['listings', 'Listings managed', 'store'], ['buyers', 'Buyer representation', 'user-search'], ['reports', 'White-label reports', 'file-text'], ['commissions', 'Commissions', 'coins'], ['messages', 'Messages', 'message-square'], ['settings', 'Settings', 'settings']],
    admin: [['dashboard', 'Overview', 'layout-dashboard'], ['users', 'User verification', 'shield-check'], ['listings', 'Listing review', 'list-checks'], ['valuations', 'Valuations', 'gauge'], ['deals', 'Deals', 'route'], ['disputes', 'Disputes & flags', 'flag'], ['content', 'Content', 'file-pen'], ['settings', 'Settings', 'settings']],
    partner: [['dashboard', 'Dashboard', 'layout-dashboard'], ['escrow', 'Deal escrow detail', 'landmark'], ['documents', 'Documents', 'files'], ['reports', 'Reports', 'bar-chart-3']]
  };
  var hrefOf = function (role, m) { var p = m.split('#'); return BASE + role + '/' + p[0] + '.html' + (p[1] ? '#' + p[1] : ''); };
  var user = function (r) { return MICS_USERS.filter(function (u) { return u.role === r; })[0]; };

  /* ---- shell ---- */
  document.body.insertAdjacentHTML('afterbegin', '<div class="proto-banner">Prototype template: for demonstration only. Not a live service.</div>');
  var main = $('main');
  if (ROLE === 'public') {
    var nav = PUBLIC_NAV.map(function (n) { return '<a href="' + BASE + n[0] + '"' + (n[0] === FILE ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('');
    var back = store.get('mics-role', null);
    main.insertAdjacentHTML('beforebegin',
      '<header class="site-header"><div class="container"><a class="logo" href="' + BASE + 'index.html"><img src="' + BASE + 'assets/logo/mics-logo.jpg" alt="MICS, Comprehensive Financial Services" width="87" height="52"></a>' +
      '<button class="menu-btn" aria-label="Menu" aria-expanded="false">Menu</button><nav class="nav" aria-label="Main">' + nav + '</nav>' +
      '<div class="nav-actions"><a class="btn red sm" href="' + BASE + 'valuation.html">Get a free valuation</a>' + (back && user(back) ? '<a class="btn ghost sm" href="' + BASE + user(back).home + '">My portal</a>' : '<a class="btn ghost sm" href="' + BASE + 'login.html">Log in</a>') + '</div></div></header>');
    main.insertAdjacentHTML('afterend',
      '<footer class="site-footer"><div class="container"><div class="grid g4"><div><span class="logo-tile"><img src="' + BASE + 'assets/logo/mics-logo.jpg" alt="MICS logo"></span><p>Multi-disciplinary professional services across the UAE\'s premier financial centres.</p></div>' +
      '<div><h4>Offices</h4><p>DIFC, Dubai<br>DMCC, Dubai<br>ADGM, Abu Dhabi</p><a href="mailto:info@mics.ae">info@mics.ae</a></div>' +
      '<div><h4>Portal</h4><a href="' + BASE + 'valuation.html">Free valuation</a><a href="' + BASE + 'marketplace.html">Marketplace</a><a href="' + BASE + 'how-it-works.html">How it works</a><a href="' + BASE + 'pricing.html">Pricing</a></div>' +
      '<div><h4>Company</h4><a href="' + BASE + 'about.html">About MICS</a><a href="' + BASE + 'contact.html">Contact</a><a href="' + BASE + 'sitemap.html">Prototype sitemap</a><a href="https://www.mics.ae">www.mics.ae</a></div></div>' +
      '<div class="legal"><span>© MICS International</span><span><a style="display:inline" href="' + BASE + 'legal.html">Terms</a> · <a style="display:inline" href="' + BASE + 'legal.html#privacy">Privacy</a> · <a style="display:inline" href="' + BASE + 'legal.html#disclaimer">Disclaimer</a></span></div>' +
      '<p style="font-size:.8rem;margin:8px 0 0">Valuations are indicative estimates and not financial advice.</p></div></footer>');
    $('.menu-btn').onclick = function () { var h = $('.site-header'); h.classList.toggle('open'); this.setAttribute('aria-expanded', h.classList.contains('open')); };
  } else {
    var u = user(ROLE);
    var links = MENUS[ROLE].map(function (m) {
      var key = m[0], base = key.split('#')[0], isSet = key.indexOf('#') > -1;
      var cur = base === FILE.replace('.html', '') && (isSet ? location.hash === '#settings' : !(base === 'profile' && location.hash === '#settings'));
      return '<a href="' + hrefOf(ROLE, m[0]) + '"' + (cur ? ' aria-current="page"' : '') + '>' + ic(m[2]) + m[1] + '</a>';
    }).join('');
    var wrap = document.createElement('div');
    wrap.className = 'app';
    wrap.innerHTML = '<aside class="sidebar"><a class="logo-tile" href="' + BASE + 'index.html"><img src="' + BASE + 'assets/logo/mics-logo.jpg" alt="MICS home"></a><nav aria-label="Portal">' + links + '</nav></aside>' +
      '<div class="app-main"><div class="topbar"><button class="side-toggle" aria-label="Open menu">☰</button><div class="search"><input type="search" id="gsearch" placeholder="Search pages…" aria-label="Search pages" autocomplete="off"><div class="search-res" hidden></div></div><span class="sp"></span>' +
      '<span class="chip ' + ROLE + '">' + u.label + ' view</span><button class="bell" aria-label="Notifications">' + ic('bell') + '<span class="dot">3</span></button>' +
      '<span class="avatar" title="' + u.name + '">' + u.name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('') + '</span><a class="muted" id="logout" href="' + BASE + 'login.html">Log out</a></div></div>';
    main.parentNode.insertBefore(wrap, main);
    main.classList.add('content');
    $('.app-main', wrap).appendChild(main);
    $('.side-toggle', wrap).onclick = function () { wrap.classList.toggle('side-open'); };
    store.set('mics-role', ROLE);
    $('#logout').onclick = function () { store.set('mics-role', null); };

    /* search: jump to any page of this portal or the public site */
    var items = MENUS[ROLE].map(function (m) { return [m[1], hrefOf(ROLE, m[0])]; }).concat(PUBLIC_NAV.map(function (n) { return [n[1] + ' (public)', BASE + n[0]]; }));
    var gs = $('#gsearch'), res = $('.search-res');
    gs.addEventListener('input', function () {
      var q = gs.value.trim().toLowerCase();
      var hit = q ? items.filter(function (i) { return i[0].toLowerCase().indexOf(q) > -1; }).slice(0, 6) : [];
      res.innerHTML = hit.map(function (i) { return '<a href="' + i[1] + '">' + esc(i[0]) + '</a>'; }).join('') || '<a href="#" onclick="return false">No pages match</a>';
      res.hidden = !q;
    });
    gs.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = $('a', res); if (a && a.getAttribute('href') !== '#') location.href = a.href; } });

    /* notifications */
    var NOTES = { seller: ['New NDA request from Verified buyer #D19', 'Offer received: AED 1.62M', 'Listing approved by MICS'], buyer: ['NDA approved for Managed IT services provider', 'New match: Family dental clinic, Sharjah', 'Proof of funds under review'], advisor: ['Client listing published', 'New offer on Specialty café', 'Commission statement ready'], admin: ['2 users waiting for verification', '1 listing waiting for review', 'Dispute F-12 opened'], partner: ['Deal D-1001 awaiting funding', 'Funds received for D-1002', 'Release requested for D-1003'] };
    $('.bell', wrap).onclick = function (e) {
      e.stopPropagation();
      var ex = $('.notif'); if (ex) { ex.remove(); return; }
      var d = document.createElement('div'); d.className = 'notif';
      d.innerHTML = '<div><strong>Notifications</strong></div>' + NOTES[ROLE].map(function (t) { return '<div>' + esc(t) + '<br><span class="muted">Sample · just now</span></div>'; }).join('');
      $('.app-main', wrap).appendChild(d); $('.bell .dot', wrap).remove();
    };
  }

  /* role switcher */
  var fab = document.createElement('div');
  fab.className = 'role-fab';
  fab.innerHTML = '<div class="menu"><small>Jump to a view</small><a href="' + BASE + 'index.html">Public website</a>' +
    MICS_USERS.map(function (x) { return '<a href="' + BASE + x.home + '" data-role="' + x.role + '">' + x.label + (x.role === ROLE ? ' ✓' : '') + '</a>'; }).join('') + '</div><button aria-expanded="false">Switch role</button>';
  document.body.appendChild(fab);
  $('button', fab).onclick = function (e) { e.stopPropagation(); fab.classList.toggle('open'); this.setAttribute('aria-expanded', fab.classList.contains('open')); };
  $$('[data-role]', fab).forEach(function (a) { a.addEventListener('click', function () { store.set('mics-role', a.dataset.role); }); });

  /* tabs */
  var tabShow = {};
  $$('[data-tabs]').forEach(function (t, ti) {
    var btns = $$('button', t), panels = $$('[data-panel]', t.parentNode);
    function show(k) { btns.forEach(function (b) { b.setAttribute('aria-selected', b.dataset.tab === k); }); panels.forEach(function (p) { p.hidden = p.dataset.panel !== k; }); }
    tabShow[ti] = show;
    t._show = show;
    btns.forEach(function (b) { b.onclick = function () { show(b.dataset.tab); }; });
    show((location.hash && btns.some(function (b) { return '#' + b.dataset.tab === location.hash; })) ? location.hash.slice(1) : btns[0].dataset.tab);
  });
  window.addEventListener('hashchange', function () { location.reload(); });

  /* remembered checkboxes */
  var ckKey = 'ck:' + location.pathname;
  var ckState = store.get(ckKey, {});
  $$('.checks input').forEach(function (c, i) {
    if (ckState[i] !== undefined) c.checked = ckState[i];
    c.addEventListener('change', function () { ckState[i] = c.checked; store.set(ckKey, ckState); progress(); });
  });
  function progress() {
    $$('[data-progress]').forEach(function (el) {
      var boxes = $$('.checks input', el.closest('.card') || document);
      el.textContent = boxes.filter(function (b) { return b.checked; }).length + ' of ' + boxes.length + ' done';
    });
  }
  progress();

  /* clicks: modals, toasts, row actions, groups, locked-until */
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-modal]'), c = e.target.closest('[data-close]'), t = e.target.closest('[data-toast]');
    if (m) { var md = $('#' + m.dataset.modal); md.classList.add('open'); md.dataset.src = m.dataset.row ? 'row' : ''; md._row = m.closest('tr'); md._btn = m; }
    if (c || (e.target.classList && e.target.classList.contains('modal'))) $$('.modal.open').forEach(function (x) { x.classList.remove('open'); });
    if (t) {
      toast(t.dataset.toast);
      var done = t.dataset.done, row = t.closest('tr'), cell = t.closest('td');
      if (t.dataset.group) $$('[data-group="' + t.dataset.group + '"]').forEach(function (b) { if (b !== t) { b.disabled = true; b.textContent = '-'; } });
      if (t.hasAttribute('data-row') && row && cell) { $$('button', cell).forEach(function (b) { if (b !== t) b.remove(); }); row.classList.add('gone'); }
      if (done) { t.textContent = done; t.disabled = true; }
      if (t.dataset.unlock) { var n = $('#' + t.dataset.unlock); if (n) n.disabled = false; }
      if (t.dataset.go) setTimeout(function () { location.href = BASE + t.dataset.go; }, 900);
    }
    if (!e.target.closest('.role-fab')) fab.classList.remove('open');
    if (!e.target.closest('.notif') && !e.target.closest('.bell')) { var nn = $('.notif'); if (nn) nn.remove(); }
    if (!e.target.closest('.search')) { var sr = $('.search-res'); if (sr) sr.hidden = true; }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $$('.modal.open').forEach(function (x) { x.classList.remove('open'); }); });

  /* NDA sign modal: marks the row signed */
  var sign = $('#signNda');
  if (sign) $('[data-confirm]', sign).onclick = function () {
    if (!$('input[type=checkbox]', sign).checked) { toast('Tick the box to accept the NDA.'); return; }
    var row = sign._row; sign.classList.remove('open');
    if (row) { row.cells[1].innerHTML = '<span class="badge ok">Signed</span>'; row.cells[3].innerHTML = '<a href="business.html">Open business</a>'; }
    toast('NDA signed (sample). Full details are now unlocked.');
  };
  /* generic confirm modals: update the triggering button */
  $$('.modal [data-confirm]:not(#signNda *)').forEach(function (b) {
    b.onclick = function () { var md = b.closest('.modal'); md.classList.remove('open'); var src = md._btn; toast(md.dataset.msg || 'Done (sample).'); if (src) { src.textContent = md.dataset.done || 'Requested'; src.disabled = true; } };
  });

  /* forms: inline success, stepper next, live preview */
  $$('form[data-dummy]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var tabsEl = f.closest('[data-panel]') && $('[data-tabs]', f.closest('[data-panel]').parentNode);
      if (f.dataset.next && tabsEl) { tabsEl._show(f.dataset.next); toast('Saved. On to the next step.'); return; }
      var m = $('.form-msg', f); if (!m) { m = document.createElement('div'); m.className = 'form-msg'; m.setAttribute('role', 'status'); f.appendChild(m); }
      m.textContent = f.dataset.dummy; if (f.dataset.go) { m.innerHTML += ' <a href="' + BASE + f.dataset.go + '">Continue →</a>'; }
      if (f.dataset.reset !== undefined) f.reset();
    });
  });
  $$('[data-pv]').forEach(function (i) { i.addEventListener('input', function () { var t = $('#pv-' + i.dataset.pv); if (t) t.textContent = i.dataset.fmt === 'aed' ? aed(+i.value || 0) : (i.value || '-'); }); });

  /* chat */
  $$('.chat').forEach(function (ch) {
    var msgs = $('.msgs', ch), fm = $('form', msgs);
    $$('.list div', ch).forEach(function (d) { d.onclick = function () { $$('.list div', ch).forEach(function (x) { x.classList.remove('on'); }); d.classList.add('on'); }; });
    fm.addEventListener('submit', function (e) {
      var inp = $('input', fm), v = inp.value.trim(); if (!v) return;
      var mk = function (t, me) { var b = document.createElement('div'); b.className = 'bubble' + (me ? ' me' : ''); b.textContent = t; msgs.insertBefore(b, fm.parentNode); };
      mk(v, true); inp.value = '';
      setTimeout(function () { mk('Thanks, noted. (Automatic sample reply.)'); }, 900);
    }, true);
  });

  /* data room uploads */
  var dz = $('#dropzone');
  if (dz) {
    var fi = $('input[type=file]', dz.parentNode), list = $('#uploaded');
    dz.onclick = function () { fi.click(); };
    fi.onchange = function () { Array.prototype.forEach.call(fi.files, function (f) { var li = document.createElement('tr'); li.innerHTML = '<td>' + esc(f.name) + '</td><td>' + Math.max(1, Math.round(f.size / 1024)) + ' KB</td><td><span class="badge warn">Pending MICS check</span></td>'; list.appendChild(li); }); toast(fi.files.length + ' file(s) added (sample, not uploaded anywhere).'); fi.value = ''; $('#uploadedWrap').hidden = false; };
  }

  /* login / register */
  var lf = $('#loginForm');
  if (lf) {
    $$('.demo-box button').forEach(function (b) { b.onclick = function () { $('#email').value = b.dataset.email; $('#pw').value = 'demo'; $('#pw').focus(); }; });
    lf.onsubmit = function (e) { e.preventDefault(); var em = $('#email').value.trim().toLowerCase(), x = MICS_USERS.filter(function (u) { return u.email === em; })[0] || MICS_USERS[0]; store.set('mics-role', x.role); location.href = BASE + x.home; };
  }
  var rf = $('#registerForm');
  if (rf) rf.onsubmit = function (e) { e.preventDefault(); var r = (rf.querySelector('input[name=role]:checked') || {}).value || 'seller'; store.set('mics-role', r); location.href = BASE + user(r).home; };

  /* valuation calculator */
  var vf = $('#valForm');
  if (vf) {
    $('#sector').innerHTML = Object.keys(MICS_VAL.sectors).map(function (k) { return '<option value="' + k + '">' + MICS_VAL.sectors[k].label + '</option>'; }).join('');
    $('#emirate').innerHTML = MICS_VAL.emirates.map(function (x) { return '<option>' + x + '</option>'; }).join('');
    vf.onsubmit = function (e) {
      e.preventDefault();
      var r = MICS_VAL.estimate({ sector: vf.sector.value, revenue: vf.revenue.value, profit: vf.profit.value, years: vf.years.value, licence: vf.licence.value });
      var band = r.score >= 75 ? ['Strong', 'ok'] : r.score >= 55 ? ['Fair', 'warn'] : ['Needs work', 'bad'];
      $('#valResult').innerHTML = '<span class="sample">Sample estimate</span><h3 style="margin-top:8px">Estimated value range</h3><p class="price">' + aed(r.low) + ' – ' + aed(r.high) + '</p>' +
        '<div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap"><div class="gauge" style="--v:' + r.score + '"><div><b>' + r.score + '</b><small>of 100</small></div></div><div><h4>Business Health Score</h4><span class="badge ' + band[1] + '">' + band[0] + '</span><p class="muted" style="margin-top:8px">Midpoint ' + aed(r.mid) + '. Indicative only, placeholder sector multiples.</p></div></div>' +
        '<hr style="border:0;border-top:1px solid var(--line);margin:24px 0"><h4>Want a number you can rely on?</h4><div class="btn-row"><a class="btn navy" href="pricing.html">Upgrade to Verified report</a><a class="btn ghost" href="register.html">Save it, create account</a></div>';
      $('#valResult').hidden = false; var h = $('#valHint'); if (h) h.hidden = true;
      $('#valResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
  }

  /* listings grid + filters + save */
  var lg = $('[data-listings]');
  if (lg) {
    var detail = lg.dataset.detail || 'listing.html', limit = +lg.dataset.limit || 99, onlySaved = lg.dataset.saved, matched = lg.dataset.matched;
    var savedIds = function () { return store.get('mics-saved', [1, 4, 9]); };
    var draw = function () {
      var f = {}; $$('#filters select').forEach(function (s) { f[s.name] = s.value; });
      var sv = savedIds();
      var rows = MICS_LISTINGS.filter(function (l) {
        return (!f.sector || l.sector === f.sector) && (!f.emirate || l.emirate === f.emirate) && (!f.price || l.ask <= +f.price) && (!f.profit || l.profit >= +f.profit) && (!f.deal || l.deal === f.deal) && (!onlySaved || sv.indexOf(l.id) > -1);
      }).slice(0, limit);
      lg.innerHTML = rows.map(function (l) {
        var on = sv.indexOf(l.id) > -1, isBiz = detail.indexOf('business') > -1;
        return '<article class="card listing"><div class="pill-row"><span class="badge navy">' + l.sectorLabel + '</span>' + (l.verified ? '<span class="badge ok">Verified</span>' : '') + (matched && l.score >= 75 ? '<span class="badge warn">Matched for you</span>' : '') + '</div>' +
          '<h3>' + l.name + '</h3><div class="meta"><span>' + l.emirate + '</span><span>Revenue ' + l.revenue + '</span><span>Profit ' + aed(l.profit) + '/yr</span><span>' + l.deal + '</span></div>' +
          '<div style="display:flex;justify-content:space-between;align-items:end"><div><div class="muted">Asking price</div><div class="ask">' + aed(l.ask) + '</div></div><div class="muted">Health <b style="color:var(--ink)">' + l.score + '</b>/100</div></div>' +
          '<div class="foot"><a class="btn ' + (matched ? 'navy' : 'ghost') + ' sm" href="' + BASE + detail + (isBiz ? '' : '?id=' + l.id) + '">View ' + (isBiz ? 'business' : 'teaser') + '</a>' +
          '<button class="save-btn" data-save="' + l.id + '" aria-pressed="' + on + '" aria-label="' + (on ? 'Remove from saved' : 'Save listing') + '">' + ic('heart') + '</button><span class="sample">Sample</span></div></article>';
      }).join('') || '<p>No businesses match.</p>';
      var c = $('#count'); if (c) c.textContent = rows.length + ' sample businesses';
      if (window.lucide) window.lucide.createIcons();
    };
    lg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]'); if (!b) return;
      var id = +b.dataset.save, sv = savedIds(), i = sv.indexOf(id);
      if (i > -1) sv.splice(i, 1); else sv.push(id);
      store.set('mics-saved', sv); toast(i > -1 ? 'Removed from saved listings.' : 'Saved. Find it under Saved listings.'); draw();
    });
    var fl = $('#filters');
    if (fl) {
      var opts = function (a) { return a.map(function (x) { return '<option value="' + x[0] + '">' + x[1] + '</option>'; }).join(''); };
      fl.innerHTML = '<div><label for="fs">Sector</label><select id="fs" name="sector"><option value="">All sectors</option>' + opts(Object.keys(MICS_VAL.sectors).map(function (k) { return [k, MICS_VAL.sectors[k].label]; })) + '</select></div>' +
        '<div><label for="fe">Emirate</label><select id="fe" name="emirate"><option value="">All emirates</option>' + opts(MICS_VAL.emirates.map(function (x) { return [x, x]; })) + '</select></div>' +
        '<div><label for="fp">Max asking price</label><select id="fp" name="price"><option value="">Any</option>' + opts([[1500000, 'AED 1.5M'], [3000000, 'AED 3M'], [5000000, 'AED 5M'], [10000000, 'AED 10M']]) + '</select></div>' +
        '<div><label for="fr">Min annual profit</label><select id="fr" name="profit"><option value="">Any</option>' + opts([[500000, 'AED 500K'], [1000000, 'AED 1M'], [2000000, 'AED 2M']]) + '</select></div>' +
        '<div><label for="fd">Deal type</label><select id="fd" name="deal"><option value="">Any</option>' + opts([['Share sale', 'Share sale'], ['Asset sale', 'Asset sale']]) + '</select></div>';
      fl.addEventListener('change', draw);
    }
    draw();
  }

  /* listing teaser page */
  var lt = $('#teaser');
  if (lt) {
    var id = +(new URLSearchParams(location.search).get('id')) || 1, l = MICS_LISTINGS.filter(function (x) { return x.id === id; })[0] || MICS_LISTINGS[0];
    $$('[data-f]', lt.parentNode).forEach(function (el) { var v = l[el.dataset.f]; if (el.dataset.f === 'ask' || el.dataset.f === 'profit') v = aed(v); el.textContent = v; });
    var g = $('#teaserGauge'); if (g) { g.style.setProperty('--v', l.score); $('b', g).textContent = l.score; }
    var vb = $('#teaserVerified'); if (vb) vb.hidden = !l.verified;
  }


  var run = function () { if (window.lucide) window.lucide.createIcons(); };
  run(); window.addEventListener('load', run);
})();
