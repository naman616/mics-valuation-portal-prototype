const L = require('./lib');
const { page, ico, pl, badge, sample, grid, card, tbl, bar, gauge, field, form, checks, timeline, tabs, ptitle, kpi, btn, tbtn, chat, modal, decide } = L;
const STAGES = ['Letter of intent (LOI)', 'Due diligence', 'Sale agreement', 'Escrow funded', 'DET approval / notarisation', 'Licence updated', 'Funds released'];
const panel = (t, inner, right = '') => `<div class="card"><div class="panel-title"><h3>${t}</h3>${right}</div>${inner}</div>`;
const S = 'seller|Seller portal', B = 'buyer|Buyer portal', A = 'advisor|Advisor portal', M = 'admin|Admin portal', R = 'partner|Escrow / Partner portal';
const row = (...c) => c;
const ok = t => badge(t, 'ok'), warn = t => badge(t, 'warn'), bad = t => badge(t, 'bad'), navy = t => badge(t, 'navy');
const dealTable = tbl(['Deal', 'Business', 'Price', 'Stage', 'Escrow'], [
  ['D-1001', 'Specialty café, Dubai Marina', 'AED 1.75M', warn('Due diligence'), warn('Awaiting funding')],
  ['D-1002', 'Managed IT services provider, Abu Dhabi', 'AED 6.5M', navy('Escrow funded'), ok('Funds held')],
  ['D-1003', 'Language & tutoring centre, Abu Dhabi', 'AED 2.5M', ok('Funds released'), ok('Released')]]);
const msgs = (role, other) => page(`${role}/messages.html`, 'Messages', 'Secure messages with deal parties and MICS.', role === 'seller' ? S : role === 'buyer' ? B : A, ptitle('Messages', 'Conversations with deal parties and MICS', pl('Real-time secure messaging.')) + chat(role, other));
const toc = '<p class="muted">' + sample + ' All figures on this page are dummy data.</p>';
const marks = { '': '' };

/* ================= SELLER ================= */
page('seller/dashboard.html', 'Seller dashboard', 'Valuation summary, listing status, NDA requests, offers and next steps.', S,
  ptitle('Welcome, Sample Seller', 'Specialty café, Dubai Marina ' + sample, '<a class="btn red sm" href="listing-edit.html">Edit listing</a>') +
  kpi([['AED 1.5–2.2M', 'Estimated value range'], ['78 / 100', 'Business Health Score'], ['Published', 'Listing status'], ['2 pending', 'NDA requests']]) +
  `<div class="cols">${panel('Valuation summary', `<div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap">${gauge(78)}<div><p>Instant estimate based on your answers. Upgrade to a Verified report to earn the Verified badge and attract more buyers.</p><a class="btn navy sm" href="valuation.html">View valuation</a></div></div>`)}
  ${panel('Next steps', checks([['Complete company profile (KYB)', 1], ['Upload VAT returns', 0], ['Upload corporate tax returns', 0], ['Approve pending NDA requests', 0], ['Upgrade to Verified valuation', 0]]))}</div>
  <div class="cols">${panel('Offers received', tbl(['Buyer', 'Price', 'Deposit', 'Status'], [['Verified buyer #A12', 'AED 1.75M', '10%', warn('Under review')], ['Verified buyer #B07', 'AED 1.62M', '5%', navy('New')]]), '<a href="offers.html">Compare →</a>')}
  ${panel('Buyer requests', tbl(['Buyer', 'Status'], [['Verified buyer #C03', warn('NDA pending')], ['Verified buyer #D19', warn('NDA pending')]]), '<a href="requests.html">Review →</a>')}</div>`);

page('seller/valuation.html', 'My valuation', 'Value range, method, score breakdown by area and upgrade CTA.', S,
  ptitle('My valuation', 'Instant estimate, indicative only', '<button class="btn red sm" data-modal="upg">Upgrade to Verified</button>') + modal('upg', 'Upgrade to a Verified valuation', '<p>MICS will check your documents against your financials and add the Verified badge to your listing. Price: AED TBC (to be decided).</p>', { cta: 'Request upgrade', msg: 'Upgrade requested (sample). A MICS valuer would contact you.', done: 'Upgrade requested' }) +
  `<div class="cols">${panel('Estimated value', `<p class="price">AED 1.5M – 2.2M</p><p>Method: blended profit and revenue multiples with age and licence adjustments. ${pl('Full valuation engine with DCF and market comparables.')}</p><div style="display:flex;gap:24px;align-items:center">${gauge(78)}<div><h4>Business Health Score</h4>${ok('Strong')}</div></div>`)}
  ${panel('Score breakdown', [['Financials', 21, 25], ['Customers', 11, 15], ['Growth', 11, 15], ['Compliance', 12, 15], ['Owner dependency', 6, 10], ['Licence & premises', 8, 10], ['Staff & visas', 4, 5], ['Deal readiness', 5, 5]].map(a => bar(...a)).join(''))}</div>` + toc);

page('seller/listing-edit.html', 'Create / edit listing', 'Multi-step listing form with anonymous teaser preview.', S,
  ptitle('Create / edit listing', 'Five short steps. Your name is never shown publicly.') +
  `<div class="cols"><div class="card">${tabs([['s1', '1 Business'], ['s2', '2 Financials'], ['s3', '3 Deal type'], ['s4', '4 Teaser'], ['s5', '5 Photos']], [
    ['s1', form([field('Listing title (no names)', 'text', 'value="Specialty café, Dubai Marina" data-pv="title"'), field('Emirate', ['Dubai', 'Abu Dhabi', 'Sharjah'], 'data-pv="emirate"'), field('Years trading', 'number', 'value="6"'), field('Staff count', 'number')], 'Save & continue', '', { next: 's2' })],
    ['s2', form([field('Annual profit (AED)', 'number', 'value="620000" data-pv="profit" data-fmt="aed"'), field('Asking price (AED)', 'number', 'value="1800000" data-pv="ask" data-fmt="aed"'), field('Annual revenue (AED)', 'number'), field('Licence type', ['Mainland', 'Free zone'])], 'Save & continue', '', { next: 's3' })],
    ['s3', form([field('Deal type', ['Share sale', 'Asset sale'], 'data-pv="deal"'), field('Reason for sale', ['Retirement', 'Owner relocating abroad', 'Succession planning'])], 'Save & continue', '', { next: 's4' })],
    ['s4', form(['<div class="field" style="grid-column:1/-1"><label for="t">Teaser text (no names or addresses)</label><textarea id="t" data-pv="teaser">Well-established business with loyal customers and strong margins.</textarea></div>'], 'Save & continue', '', { next: 's5' })],
    ['s5', `<div class="ph" style="min-height:140px">Photo upload ${pl('Photo upload with automatic face and sign blurring.')}</div><div style="height:16px"></div>${form([], 'Submit for MICS review', 'Submitted for review (sample). MICS would check it before it is published.', { go: 'seller/dashboard.html' })}`]])}</div>
  ${panel('Anonymous preview', `<span class="badge navy">Preview</span><h3 style="margin-top:16px" id="pv-title">Specialty café, Dubai Marina</h3><p class="muted"><span id="pv-emirate">Dubai</span> · <span id="pv-deal">Share sale</span> · Profit <span id="pv-profit">AED 620K</span>/yr</p><p style="font-weight:800;color:var(--ink);font-size:1.3rem" id="pv-ask">AED 1.8M</p><p id="pv-teaser">Well-established business with loyal customers and strong margins.</p>${sample}`)}</div>`);

page('seller/data-room.html', 'Data room', 'Document folders with upload placeholders and a "who viewed" log.', S,
  ptitle('Data room', 'Share documents only with approved buyers', pl('Secure upload, watermarking and access control.')) +
  `<div class="grid g4" style="margin-bottom:24px">${['Licence & MOA', 'Financials', 'VAT returns', 'CT returns', 'Ejari & lease', 'Staff & gratuity', 'Contracts', 'Assets'].map((f, i) => `<div class="folder">${ico('folder')}<div><strong>${f}</strong><br><span class="muted">${[2, 3, 4, 0, 1, 2, 5, 1][i]} files</span></div></div>`).join('')}</div>
  <div class="ph" id="dropzone" role="button" tabindex="0" style="min-height:96px;margin-bottom:16px;cursor:pointer">Click to choose files (sample, nothing leaves your computer)</div><input type="file" multiple hidden>
  <div id="uploadedWrap" hidden style="margin-bottom:24px"><div class="tbl-wrap"><table><thead><tr><th>New file</th><th>Size</th><th>Status</th></tr></thead><tbody id="uploaded"></tbody></table></div></div>${panel('Who viewed', tbl(['Viewer', 'Folder', 'When'], [['Verified buyer #A12', 'Financials', 'Today, 10:20'], ['Verified buyer #A12', 'VAT returns', 'Today, 10:24'], ['Verified buyer #B07', 'Licence & MOA', 'Yesterday']]))}`);

page('seller/requests.html', 'Buyer requests', 'NDA approval queue with approve / decline.', S,
  ptitle('Buyer requests', 'Approve or decline access. Buyers are already verified.') +
  tbl(['Buyer', 'Type', 'Proof of funds', 'Requested', 'Action'], [
    ['Verified buyer #C03', 'Individual investor', ok('Verified'), '2 days ago', decide(['Approve','Approved'],['Reject','Rejected'])],
    ['Verified buyer #D19', 'Company', ok('Verified'), 'Today', decide(['Approve','Approved'],['Reject','Rejected'])]]) + toc);

page('seller/offers.html', 'Offers', 'Side-by-side offer comparison table.', S,
  ptitle('Offers', 'Compare terms side by side') +
  `<div class="tbl-wrap"><table><thead><tr><th>Term</th><th>Buyer #A12</th><th>Buyer #B07</th><th>Buyer #E22</th></tr></thead><tbody>
  <tr><td>Offer price</td><td class="best">AED 1.75M</td><td>AED 1.62M</td><td>AED 1.70M</td></tr><tr><td>Deposit</td><td>10%</td><td>5%</td><td class="best">15%</td></tr><tr><td>Payment terms</td><td>Escrow, single payment</td><td>Escrow, 2 instalments</td><td>Escrow, single payment</td></tr>
  <tr><td>Conditions</td><td>Clean due diligence</td><td>Lease renewal</td><td>Staff retention</td></tr><tr><td>Proposed closing</td><td>45 days</td><td>60 days</td><td class="best">30 days</td></tr><tr><td>Action</td>${['A12', 'B07', 'E22'].map(b => `<td>${tbtn('Accept', 'Offer from buyer #' + b + ' accepted. Opening the deal tracker…', 'ok', 'Accepted', 'data-group="offers" data-go="seller/deal.html"')}<br><br><button class="btn sm ghost" data-modal="counter">Counter</button></td>`).join('')}</tr></tbody></table></div>` + modal('counter', 'Send a counter-offer', field('Your counter price (AED)', 'number', 'value="1850000"') + '<p class="muted">The buyer is notified and can accept or revise.</p>', { cta: 'Send counter', msg: 'Counter-offer sent (sample).', done: 'Counter sent' }) + toc);

const dealPage = (role, grp, extra = '') => page(`${role}/deal.html`, 'Deal tracker', 'Milestone timeline from LOI to funds released.', grp,
  ptitle('Deal tracker' + (role === 'buyer' ? ' & escrow status' : ''), 'D-1002 · Managed IT services provider, Abu Dhabi ' + sample) + `<div class="cols">${panel('Milestones', timeline(STAGES, 3))}${panel('Escrow', `<p>${ok('Funds held')}</p><p class="price">AED 6.5M</p><p class="muted">Held by the licensed escrow partner, not by this portal. Released only on milestones.</p>${pl('Live escrow status from the partner API.')}`)}</div>` + extra);
dealPage('seller', S); dealPage('buyer', B);

page('seller/profile.html', 'Profile & KYB', 'Company verification (KYB) and account settings.', S,
  ptitle('Profile & KYB') + tabs([['kyb', 'Profile & KYB'], ['settings', 'Settings']], [
    ['kyb', `<div class="grid g2"><div class="card">${form([field('Contact name'), field('Email', 'email'), field('Company name'), field('Trade licence number')], 'Save')}</div>${panel('KYB status', tbl(['Item', 'Status'], [['Trade licence', ok('Verified')], ['Owner ID', ok('Verified')], ['Sanctions screening', warn('In progress')]]) + pl('Automated KYB and sanctions screening.'))}</div>`],
    ['settings', `<div class="card" style="max-width:560px">${form([field('Language', ['English', 'Arabic (planned)']), field('Notifications', ['Email', 'Email and SMS'])], 'Save settings')}</div>`]]));
msgs('seller', 'Verified buyer #A12');

/* ================= BUYER ================= */
page('buyer/dashboard.html', 'Buyer dashboard', 'Matches, saved listings, active deals, verification status.', B,
  ptitle('Welcome, Sample Buyer', 'Your acquisition overview ' + sample, '<a class="btn red sm" href="browse.html">Browse matches</a>') +
  kpi([['6', 'Matched businesses'], ['3', 'Saved listings'], ['1', 'Active deal'], ['Step 2 of 3', 'Verification']]) +
  `<div class="cols">${panel('Matched for you', tbl(['Business', 'Asking', 'Score'], [['Managed IT services provider, Abu Dhabi', 'AED 6.8M', '88'], ['Family dental clinic, Sharjah', 'AED 4.2M', '84'], ['Light-industrial packaging manufacturer, Sharjah', 'AED 8.9M', '81']]), '<a href="browse.html">All →</a>')}
  ${panel('Verification', timeline(['Identity (Emirates ID / passport)', 'Proof of funds', 'Final review'], 1), '<a href="verification.html">Open →</a>')}</div>`);

page('buyer/verification.html', 'Verification', 'KYC steps with status badges.', B,
  ptitle('Verification', 'Required before you can see private data', pl('Automated KYC provider and sanctions screening.')) +
  tbl(['Step', 'Details', 'Status', 'Action'], [
    ['1. Identity', 'Emirates ID or passport', ok('Approved'), '-'], ['2. Proof of funds', 'Recent bank letter or statement', warn('Under review'), tbtn('Upload again', 'Upload is a planned feature.')], ['3. Final review', 'MICS compliance team', badge('Not started'), '-']]) + toc);

page('buyer/criteria.html', 'Acquisition criteria', 'Sectors, emirates, budget, min profit, deal type.', B,
  ptitle('Acquisition criteria', 'We use these to match you with new listings') +
  `<div class="card">${form([field('Sectors', ['Any', 'Food & Beverage', 'Healthcare & Clinics', 'IT & Technology Services']), field('Emirates', ['Any', 'Dubai', 'Abu Dhabi', 'Sharjah']), field('Maximum budget (AED)', 'number'), field('Minimum annual profit (AED)', 'number'), field('Deal type', ['Any', 'Share sale', 'Asset sale'])], 'Save criteria', 'Criteria saved (sample).')}</div>`);

page('buyer/browse.html', 'Browse & matches', 'Marketplace with "Matched for you" highlights.', B,
  ptitle('Browse & matches', 'Businesses scoring 75+ are highlighted as matches') + `<div id="filters" class="filters"></div><p class="muted" id="count"></p><div class="grid g3" data-listings data-matched="1" data-detail="buyer/business.html"></div>`);
page('buyer/saved.html', 'Saved listings', 'Listings the buyer has bookmarked.', B,
  ptitle('Saved listings') + `<div class="grid g3" data-listings data-saved="1" data-detail="buyer/business.html"></div>`);

page('buyer/ndas.html', 'NDAs', 'Signed and pending NDAs.', B,
  ptitle('NDAs', 'Signed and pending', pl('Electronic signature (UAE-compliant e-sign).')) +
  tbl(['Business', 'Status', 'Date', 'Action'], [['Managed IT services provider, Abu Dhabi', ok('Signed'), '12 days ago', '<a href="business.html">Open</a>'], ['Specialty café, Dubai Marina', ok('Signed'), '20 days ago', '<a href="business.html">Open</a>'], ['Family dental clinic, Sharjah', warn('Awaiting seller approval'), 'Today', '-'], ['Boutique fitness studio, Ras Al Khaimah', warn('Ready to sign'), 'Today', '<button class="btn sm navy" data-modal="signNda">Sign NDA</button>']]) + modal('signNda', 'Sign the non-disclosure agreement', '<p>You agree to keep all information about this business confidential and to use it only to evaluate the purchase.</p><label style="font-weight:500"><input type="checkbox"> I have read and accept this NDA</label>', { cta: 'Sign NDA' }) + toc);

page('buyer/business.html', 'Business detail', 'Unlocked info memorandum, valuation report, read-only data room, Q&A.', B,
  ptitle('Managed IT services provider, Abu Dhabi', 'NDA signed · full details unlocked ' + sample, '<a class="btn red sm" href="offer.html">Make an offer</a>') +
  tabs([['im', 'Information memorandum'], ['val', 'Valuation report'], ['dr', 'Data room'], ['qa', 'Q&A']], [
    ['im', `<div class="card"><h3>Business overview</h3><p>Managed IT services provider with recurring contracts across Abu Dhabi. Sample text for illustration.</p>${tbl(['Item', 'Detail'], [['Revenue', 'AED 5–6M'], ['Annual profit', 'AED 1.5M'], ['Asking price', 'AED 6.8M'], ['Deal type', 'Share sale'], ['Staff', 'Sample figure']])}</div>`],
    ['val', `<div class="card"><div style="display:flex;gap:24px;align-items:center">${gauge(88)}<div><h3>Verified valuation</h3><p class="price">AED 6.2M – 7.4M</p>${ok('Verified')}</div></div></div>`],
    ['dr', `<div class="grid g3">${['Licence & MOA', 'Financials', 'VAT returns', 'CT returns', 'Ejari & lease', 'Contracts'].map(f => `<div class="folder">${ico('folder')}<div><strong>${f}</strong><br><span class="muted">Read-only</span></div></div>`).join('')}</div>`],
    ['qa', `<div class="card"><p><strong>You:</strong> Is the main client contract transferable?<br><strong>Seller:</strong> Yes, with 30 days' notice to the client.</p>${form(['<div class="field" style="grid-column:1/-1"><label for="q">Ask a question</label><textarea id="q"></textarea></div>'], 'Send question', 'Q&A is a planned feature.')}</div>`]]));

page('buyer/offer.html', 'Make an offer', 'Structured offer form: price, deposit, terms, conditions.', B,
  ptitle('Make an offer', 'Managed IT services provider, Abu Dhabi') + `<div class="card">${form([field('Offer price (AED)', 'number'), field('Deposit (%)', 'number'), field('Payment terms', ['Escrow, single payment', 'Escrow, two instalments']), field('Proposed closing (days)', 'number'), '<div class="field" style="grid-column:1/-1"><label for="c">Conditions</label><textarea id="c" placeholder="e.g. Clean due diligence, lease renewal"></textarea></div>'], 'Submit offer', 'Offer submitted (sample). The seller can now compare it with other offers.', { go: 'buyer/deal.html' })}<p class="muted" style="margin-top:16px">Payment is made to the escrow partner, never to the portal.</p></div>`);

const dd = (t, items) => panel(t, checks(items), '<span class="badge navy" data-progress></span>');
page('buyer/due-diligence.html', 'Due diligence', 'Checklist: financial, tax, legal, licence, lease, staff, litigation.', B,
  ptitle('Due diligence checklist', 'D-1001 · Specialty café, Dubai Marina ' + sample) + `<div class="grid g2">${dd('Financial', [['Financial statements reviewed', 1], 'Management accounts reconciled']) + dd('Tax (VAT / CT)', [['VAT returns reviewed', 1], 'Corporate tax registration checked']) + dd('Legal', ['MOA and shareholder agreements', 'Material contracts']) + dd('Licence', [['Licence active', 1], 'Permitted activities confirmed']) + dd('Lease', ['Ejari valid', 'Renewal terms']) + dd('Staff', ['Visa status', 'Gratuity liability']) + dd('Litigation', ['Court and claims search'])}</div>`);

msgs('buyer', 'Sample Seller (via MICS)');
page('buyer/profile.html', 'Profile & settings', 'Buyer profile and settings.', B,
  ptitle('Profile & settings') + `<div class="card" style="max-width:640px">${form([field('Full name'), field('Email', 'email'), field('Language', ['English', 'Arabic (planned)']), field('Alerts', ['New matches by email', 'Off'])], 'Save')}</div>`);

/* ================= ADVISOR ================= */
const lane = (t, items) => `<div class="col"><h4>${t}</h4>${items.map(i => `<div class="card"><strong>${i}</strong><br><span class="muted">Sample client</span></div>`).join('')}</div>`;
page('advisor/dashboard.html', 'Advisor dashboard', 'Client listings, pipeline kanban and commissions summary.', A,
  ptitle('Welcome, Sample Advisor', 'Your client pipeline ' + sample) + kpi([['5', 'Client listings'], ['3', 'Buyers represented'], ['2', 'Deals in progress'], ['AED TBC', 'Commission pending']]) +
  `<div class="kanban">${lane('Valuation', ['Trading company']) + lane('Listed', ['Specialty café', 'Language centre']) + lane('Offers', ['Dental clinic']) + lane('Due diligence', ['IT services']) + lane('Closed', ['Salon & spa'])}</div>`);
page('advisor/clients.html', 'Clients', 'Client list with status.', A,
  ptitle('Clients') + tbl(['Client', 'Type', 'Business', 'Status'], [['Sample Client 1', 'Seller', 'Specialty café, Dubai Marina', ok('Listed')], ['Sample Client 2', 'Seller', 'Family dental clinic, Sharjah', warn('Offers')], ['Sample Client 3', 'Buyer', '-', navy('Searching')]]));
page('advisor/listings.html', 'Listings managed', 'Manage listings on behalf of sellers.', A,
  ptitle('Listings managed', 'Edit on behalf of your sellers') + tbl(['Listing', 'Seller', 'Status', 'Action'], [['Specialty café, Dubai Marina', 'Sample Client 1', ok('Published'), tbtn('Edit', 'Opens the seller listing form (sample).')], ['Building-materials trading company, Dubai', 'Sample Client 4', warn('Awaiting MICS review'), tbtn('Edit', 'Opens the seller listing form (sample).')]]));
page('advisor/buyers.html', 'Buyer representation', 'Buyers the advisor represents.', A,
  ptitle('Buyer representation') + tbl(['Buyer', 'Budget', 'Criteria', 'Verification'], [['Sample Client 3', 'AED 3M', 'F&B, Dubai', ok('Verified')], ['Sample Client 5', 'AED 8M', 'Manufacturing, any emirate', warn('Pending')]]));
page('advisor/reports.html', 'White-label reports', 'Sample valuation report: Prepared by advisor in partnership with MICS.', A,
  ptitle('White-label reports', 'Issue valuation reports under your brand', pl('Branded PDF export of valuation reports.')) +
  `<div class="card" style="max-width:760px"><div class="eyebrow">Valuation report ${sample}</div><h2>Specialty café, Dubai Marina</h2><hr class="rule"><p class="price">AED 1.5M – 2.2M</p><div style="display:flex;gap:24px;align-items:center">${gauge(78)}<p>Indicative estimate based on sample financials.</p></div><hr style="border:0;border-top:1px solid var(--mics-line);margin:24px 0"><p><strong>Prepared by Sample Advisor in partnership with MICS.</strong></p><p class="muted">Valuations are indicative estimates and not financial advice.</p></div>`);
page('advisor/commissions.html', 'Commissions', 'Commission summary and statement.', A,
  ptitle('Commissions', 'Rates to be decided', pl('Automatic commission calculation on closed deals.')) + tbl(['Deal', 'Role', 'Commission', 'Status'], [['D-1003', 'Seller advisor', 'AED TBC', ok('Paid')], ['D-1002', 'Buyer advisor', 'AED TBC', warn('Pending close')], ['D-1001', 'Seller advisor', 'AED TBC', badge('Not due')]]));
msgs('advisor', 'Sample Client 1');
page('advisor/settings.html', 'Settings', 'Advisor profile and branding settings.', A,
  ptitle('Settings') + `<div class="card" style="max-width:640px">${form([field('Advisory firm name'), field('Contact email', 'email'), field('Report logo', 'file')], 'Save')}</div>`);

/* ================= ADMIN ================= */
const q = (t, rows) => rows;
page('admin/dashboard.html', 'Admin overview', 'KPIs and a simple chart.', M,
  ptitle('Overview', 'Platform summary ' + sample) + kpi([['128', 'Users'], ['12', 'Listings published'], ['47', 'Valuations run'], ['3', 'Deals in progress']]) +
  `<div class="cols">${panel('Valuations run per month', `<div class="chart">${[12, 18, 15, 24, 30, 35].map(v => `<div style="height:${v * 4}px"><span>${v}</span></div>`).join('')}</div><div class="chart-x">${['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => `<span>${m}</span>`).join('')}</div>`)}${panel('Deals closed', `<p class="price">1</p><p class="muted">Sample data. Real metrics will come from the database.</p>`)}</div>`);
page('admin/users.html', 'User verification', 'KYC / KYB approvals and sanctions-screening status.', M,
  ptitle('User verification queue', '', pl('Automated sanctions screening.')) + tbl(['User', 'Type', 'Documents', 'Sanctions screening', 'Action'], [
    ['Sample Buyer 7', 'Buyer (KYC)', 'ID, proof of funds', ok('Clear'), decide(['Approve','Approved'],['Reject','Rejected'])],
    ['Sample Seller 4', 'Seller (KYB)', 'Licence, owner ID', warn('Pending'), decide(['Approve','Approved'],['Reject','Rejected'])]]));
page('admin/listings.html', 'Listing review', 'Approve, request changes or reject listings.', M,
  ptitle('Listing review queue') + tbl(['Listing', 'Seller', 'Submitted', 'Action'], [['Ladies salon & spa, Dubai Hills', 'Sample Seller 9', 'Today', decide(['Approve','Approved'],['Reject','Rejected']) + ' ' + tbtn('Request changes', 'Change request sent (sample).', '', 'Changes requested', 'data-row')], ['Light-industrial packaging manufacturer, Sharjah', 'Sample Seller 2', 'Yesterday', decide(['Approve','Approved'],['Reject','Rejected']) + ' ' + tbtn('Request changes', 'Change request sent (sample).', '', 'Changes requested', 'data-row')]]));
page('admin/valuations.html', 'Valuations', 'Valuation reports and MICS valuer assignment.', M,
  ptitle('Valuations') + tbl(['Report', 'Tier', 'Business', 'Valuer', 'Action'], [['V-201', navy('Certified'), 'Managed IT services provider', 'Unassigned', '<button class="btn sm navy" data-modal="assign">Assign valuer</button>'], ['V-202', ok('Verified'), 'Specialty café', '-', '-'], ['V-203', badge('Instant'), 'Boutique fitness studio', '-', '-']]) + modal('assign', 'Assign a MICS valuer', field('Valuer', ['Sample Valuer A', 'Sample Valuer B']), { cta: 'Assign', msg: 'Valuer assigned (sample).', done: 'Assigned' }));
page('admin/deals.html', 'Deals', 'All deals and their stage.', M, ptitle('Deals') + dealTable);
page('admin/disputes.html', 'Disputes & flags', 'Open disputes and flagged items.', M,
  ptitle('Disputes & flags') + tbl(['Ref', 'Issue', 'Raised by', 'Status'], [['F-12', 'Listing description may identify the business', 'Reviewer', warn('Open')], ['F-09', 'Document mismatch in financials', 'Buyer', bad('Escalated')], ['F-03', 'Late escrow confirmation', 'Seller', ok('Resolved')]]));
page('admin/content.html', 'Content', 'Edit homepage text and FAQs (planned).', M,
  ptitle('Content', 'Homepage text and FAQs', pl('A simple editor for website text and FAQs.')) + `<div class="card" style="max-width:720px">${form([field('Homepage headline'), '<div class="field" style="grid-column:1/-1"><label for="f">FAQ</label><textarea id="f"></textarea></div>'], 'Save', 'Content editing is a planned feature.')}</div>`);
page('admin/settings.html', 'Settings', 'Fees and scoring weights (read-only, planned).', M,
  ptitle('Settings', 'Read-only in the prototype', pl('Editable fees and scoring weights.')) + `<div class="cols">${panel('Scoring weights', tbl(['Area', 'Weight'], [['Financials', 25], ['Customers', 15], ['Growth', 15], ['Compliance', 15], ['Owner dependency', 10], ['Licence & premises', 10], ['Staff & visas', 5], ['Deal readiness', 5]]))}${panel('Fees', tbl(['Item', 'Value'], [['Verified valuation', 'AED TBC'], ['Certified valuation', 'AED TBC'], ['Success fee', 'To be decided']]))}</div>`);

/* ================= PARTNER ================= */
page('partner/dashboard.html', 'Partner dashboard', 'Deals awaiting funding, funds held, releases pending.', R,
  ptitle('Escrow dashboard', 'Sample Escrow Partner ' + sample) + kpi([['1', 'Deals awaiting funding'], ['AED 6.5M', 'Funds held'], ['1', 'Releases pending'], ['1', 'Released']]) + panel('Deals', dealTable, '<a href="escrow.html">Open detail →</a>'));
page('partner/escrow.html', 'Deal escrow detail', 'Milestones with Confirm received / Release funds buttons.', R,
  ptitle('Deal D-1002', 'Managed IT services provider, Abu Dhabi · AED 6.5M', pl('Real escrow integration with bank-grade controls.')) + panel('Milestones', tbl(['Milestone', 'Status', 'Action'], [['Sale agreement signed', ok('Done'), '-'], ['Buyer funds received', warn('Awaiting'), tbtn('Confirm received', 'Funds marked as received (sample). Release is now available.', 'navy', 'Confirmed', 'data-unlock="rel"')], ['Government approval / notarisation', badge('Upcoming'), '-'], ['Licence updated', badge('Upcoming'), '-'], ['Release funds to seller', badge('Upcoming'), '<button class="btn sm red" id="rel" disabled data-toast="Release is a dummy action, no money moves." data-done="Released">Release funds</button>']])) + '<p class="muted" style="margin-top:16px">Release unlocks after you confirm the funds were received.</p>');
page('partner/documents.html', 'Documents', 'Sale agreement and transfer certificates.', R,
  ptitle('Documents') + tbl(['Document', 'Deal', 'Status'], [['Sale agreement', 'D-1002', ok('Signed')], ['Transfer certificate', 'D-1003', ok('Issued')], ['Escrow agreement', 'D-1001', warn('Draft')]]));
page('partner/reports.html', 'Reports', 'Escrow reports.', R,
  ptitle('Reports', '', pl('Downloadable escrow statements.')) + tbl(['Report', 'Period', 'Action'], [['Funds held summary', 'December', tbtn('Download', 'Download is a planned feature.')], ['Releases', 'December', tbtn('Download', 'Download is a planned feature.')]]));
