const L = require('./lib');
const { page, ico, pl, badge, sample, hero, sec, secHead, grid, card, numCard, stat, ph, tbl, field, form, checks } = L;
const G = 'Public site';

const STATS = [['250+', 'Years Combined Experience'], ['$800M+', 'Funding Arranged'], ['$150M+', 'Advising & Managing Funds (approx.)'], ['25+', 'CFAs, CAs & ACCAs'], ['Top 10', 'M&A Advisory Firms in Asia'], ['1,000+', 'Businesses, Family Offices & Structures Established'], ['300+', 'M&A & Valuation Projects'], ['5,000+', 'Licences Delivered']];
const SERVICES = [['Corporate & Strategic Finance', 'landmark'], ['Tax, E-Invoicing & Advisory', 'receipt'], ['Licensing & Structuring Assignments', 'building-2'], ['Accounting & Compliance', 'calculator'], ['Audit & Assurance', 'shield-check'], ['Wealth Management', 'gem'], ['Valuations & Due Diligence', 'scale'], ['Technology Services', 'cpu'], ['Banking & PRO Services', 'banknote']];
const svcGrid = grid(3, SERVICES.map(([n, i]) => `<div class="svc">${ico(i)}<span>${n}</span></div>`));
const statGrid = grid(4, STATS.map(s => stat(...s)));
const cta = sec(`<div class="center">${secHead('Next step', 'Find out what your business could be worth', 'It takes two minutes and costs nothing.', true)}<div class="btn-row" style="justify-content:center"><a class="btn red" href="valuation.html">Get a free valuation</a><a class="btn ghost" href="marketplace.html">Browse the marketplace</a></div></div>`, 'alt');

const exchangeSteps = ['NDA signed', 'Offer agreed', 'Due diligence', 'Sign & escrow', 'Handover'];

page('index.html', 'Home', 'Landing page: hero, Value → Match → Close, audiences, MICS stats, trust points.', G, `
<section class="hero"><div class="container"><div class="grid g2">
<div><div class="eyebrow">UAE Business Valuation &amp; Marketplace</div><h1>Value, sell and buy UAE businesses, with MICS</h1><hr class="rule"><p class="lead">A partner-led portal that gives owners an instant value range, introduces them to verified buyers, and guides the deal through to a protected handover.</p>
<div class="btn-row"><a class="btn red" href="valuation.html">Get a free valuation</a><a class="btn ghost" href="how-it-works.html">See how it works</a></div></div>
<div class="hero-card"><div class="row"><div><span class="sample">Sample estimate</span><p class="muted" style="margin:8px 0 0">Specialty café, Dubai</p><div class="price">AED 1.5M – 2.2M</div></div>${L.gauge(78)}</div><hr style="border:0;border-top:1px solid var(--line);margin:16px 0"><div class="pill-row"><span class="badge ok">Verified financials</span><span class="badge navy">NDA-protected</span><span class="badge warn">Escrow payment</span></div></div></div></div></section>
${sec(secHead('Three steps', 'Value → Match → Close') + grid(3, [numCard(1, 'Value', 'Get an estimated value range in AED and a Business Health Score from 0 to 100.'), numCard(2, 'Match', 'Your business is listed anonymously. Verified buyers discover it and request access.'), numCard(3, 'Close', 'NDA, offers, due diligence, sale agreement, escrow payment and ownership transfer.')]))}
${sec(secHead('Who it is for', 'One portal, three ways in') + grid(3, [
  card('Sellers', 'Know your number, protect your identity and compare offers side by side.', 'store') + '', card('Buyers', 'Verified opportunities that match your criteria, with a clear due diligence path.', 'search'), card('Advisors &amp; brokers', 'Manage client listings, represent buyers and issue white-label valuation reports.', 'users')].map((c, i) => c.replace('</div>', `<p style="margin:16px 0 0"><a href="${['sellers', 'buyers', 'login'][i]}.html">Learn more →</a></p></div>`))), 'alt')}
${sec(secHead('Overview', 'MICS at a glance', 'MICS International is a multi-disciplinary professional services firm operating across the UAE\'s premier financial centres.') + statGrid)}
${sec(secHead('How it works', 'From first valuation to handover') + `<div class="flow">${exchangeSteps.map((s, i) => numCard(i + 1, s, ['Confidentiality first, before any private data is shared.', 'Structured offer: price, deposit, conditions.', 'Financial, tax, legal, licence and lease checks.', 'Agreement signed; funds go to the escrow partner.', 'Licence updated and funds released on milestones.'][i])).join('')}</div><p style="margin-top:24px"><a class="btn ghost" href="how-it-works.html">Full process</a></p>`, 'alt')}
${sec(secHead('Trust', 'Built for confidence on both sides') + grid(3, [card('Verified financials', 'Verified and Certified valuation tiers, prepared with MICS valuers.', 'badge-check'), card('NDA-protected', 'Listings stay anonymous. Private data unlocks only after a signed NDA and KYC.', 'lock'), card('Escrow payments', 'No money is held by the portal. Funds sit with a licensed escrow partner and release on milestones.', 'landmark')]), 'navy')}
${cta}`);

page('how-it-works.html', 'How it works', 'Visual flow: seller lane, buyer lane and the shared deal room.', G, `
${hero('How it works', 'A clear path for both sides', 'Sellers and buyers follow their own lane, then meet in a shared deal room.')}
${sec(`<div class="lane-title">Seller lane</div><div class="flow">${[['Value', 'Instant estimate and health score.'], ['List anonymously', 'Teaser only. Your name stays hidden.'], ['Approve buyers', 'Review each NDA request.'], ['Compare offers', 'Side-by-side offer table.']].map((s, i) => numCard(i + 1, ...s)).join('')}</div>
<div class="lane-title">Buyer lane</div><div class="flow">${[['Verify', 'Identity and proof of funds.'], ['Set criteria', 'Sector, emirate, budget, profit.'], ['Match', 'See businesses that fit.'], ['Sign NDA', 'Unlock the full information memorandum.']].map((s, i) => numCard(i + 1, ...s)).join('')}</div>
<div class="lane-title">Shared deal room</div><div class="flow">${exchangeSteps.map((s, i) => numCard(i + 1, s, ['Both parties sign.', 'Structured and recorded.', 'Checklist-led, with Q&amp;A.', 'Escrow partner holds the funds.', 'Milestone releases.'][i])).join('')}</div>`)}
${sec(`<div class="card grey"><h3>Three rules that never change</h3><ul class="tick"><li>Listings are anonymous until the buyer signs an NDA.</li><li>Buyers are verified (KYC) and show proof of funds before seeing private data.</li><li>The portal never holds money. A licensed escrow partner does, releasing on milestones.</li></ul><p class="muted" style="margin:0">Scope is full business sales only. Share-stake investing is not part of this service.</p></div>`, 'alt')}${cta}`);

page('valuation.html', 'Free valuation', 'Dummy instant calculator: AED range plus health score gauge, with upgrade CTA.', G, `
${hero('Free valuation', 'What could your business be worth?', 'Answer six questions for an indicative AED range and Business Health Score.')}
${sec(`<div class="grid g2" style="align-items:start"><div class="card"><form id="valForm"><div class="form-grid">
<div class="field"><label for="sector">Sector</label><select id="sector" name="sector"></select></div>
<div class="field"><label for="emirate">Emirate</label><select id="emirate" name="emirate"></select></div>
<div class="field"><label for="revenue">Annual revenue (AED)</label><input id="revenue" name="revenue" type="number" min="0" value="3000000" required></div>
<div class="field"><label for="profit">Annual net profit (AED)</label><input id="profit" name="profit" type="number" min="0" value="700000" required></div>
<div class="field"><label for="years">Years trading</label><input id="years" name="years" type="number" min="0" value="6" required></div>
<div class="field"><label for="licence">Licence type</label><select id="licence" name="licence"><option value="mainland">Mainland</option><option value="freezone">Free zone</option></select></div></div>
<button class="btn red" type="submit">Calculate estimate</button></form></div>
<div><div class="card" id="valResult" hidden></div><div class="card grey" id="valHint"><h3>Your result appears here</h3><p>Figures use placeholder sector multiples for this demonstration. <span class="sample">Sample</span></p></div></div></div>
<script>document.addEventListener('submit',function(){var h=document.getElementById('valHint');if(h)h.hidden=true},true)</script>`)}
${sec(secHead('Go further', 'Three valuation tiers') + grid(3, [card('Instant, Free', 'Indicative range from the answers above.'), card('Verified, Paid', 'Documents checked against your financials by our team.'), card('Certified, Premium', 'Prepared and signed by MICS valuers for negotiations and lenders.')]) + '<p style="margin-top:24px"><a class="btn navy" href="pricing.html">Compare tiers</a></p>', 'alt')}`);

page('marketplace.html', 'Marketplace', 'Grid of 12 anonymous sample listings with filters.', G, `
${hero('Marketplace', 'Businesses for sale across the UAE', 'All listings are anonymous samples. Details unlock after verification and NDA.')}
${sec(`<div id="filters" class="filters"></div><p class="muted" id="count"></p><div class="grid g3" data-listings></div>`)}`);

page('listing.html', 'Listing detail', 'Public teaser with blurred locked section: "Sign NDA to unlock".', G, `
${hero('Listing', 'Business teaser', 'Anonymous summary. The business name, address and documents are hidden.')}
${sec(`<div id="teaser"><div class="grid g2" style="align-items:start"><div class="card"><div class="pill-row"><span class="badge navy" data-f="sectorLabel"></span><span class="badge ok" id="teaserVerified">Verified</span><span class="sample">Sample</span></div>
<h2 style="margin-top:16px" data-f="name"></h2><div class="tbl-wrap" style="margin-top:16px"><table><tbody>
<tr><th>Emirate</th><td data-f="emirate"></td></tr><tr><th>Revenue band</th><td data-f="revenue"></td></tr><tr><th>Annual profit</th><td data-f="profit"></td></tr><tr><th>Asking price</th><td><b data-f="ask"></b></td></tr><tr><th>Deal type</th><td data-f="deal"></td></tr><tr><th>Years trading</th><td data-f="years"></td></tr><tr><th>Reason for sale</th><td data-f="reason"></td></tr></tbody></table></div></div>
<div class="card" style="text-align:center"><h3>Business Health Score</h3><div style="display:flex;justify-content:center" id="teaserGaugeWrap"><div class="gauge" id="teaserGauge"><div><b></b><small>of 100</small></div></div></div><p class="muted" style="margin-top:16px">Score reflects financials, customers, growth, compliance and deal readiness.</p></div></div></div>
<div class="locked card" style="margin-top:24px"><div class="blur"><h3>Information memorandum</h3><p>Trading name, location, customer concentration, supplier terms, staff and visa schedule, lease details, and the last three years of financial statements are available in the full memorandum.</p><p>Data room: licence and MOA, VAT returns, corporate tax returns, Ejari, contracts and asset register.</p></div>
<div class="lock-msg"><h3>Sign NDA to unlock</h3><p>Buyers must be verified and show proof of funds first.</p><div class="btn-row"><a class="btn red" href="register.html">Register as a buyer</a><a class="btn ghost" href="login.html">Log in</a></div></div></div>`)}`);

page('sellers.html', 'For sellers', 'Benefits, 8-step selling journey and documents checklist.', G, `
${hero('For sellers', 'Sell with confidence and discretion', 'Know your value, stay anonymous, and keep control of who sees what.')}
${sec(grid(3, [card('Know your number', 'Instant value range and a health score showing what to improve.', 'gauge'), card('Stay anonymous', 'Buyers see a teaser only. You approve every NDA request.', 'eye-off'), card('Protected payment', 'Funds are held by an escrow partner and released on milestones.', 'landmark')]))}
${sec(secHead('The journey', 'Eight steps to a completed sale') + grid(4, ['Get a free valuation', 'Upgrade to Verified or Certified', 'Create your anonymous listing', 'MICS reviews the listing', 'Approve buyer NDA requests', 'Receive and compare offers', 'Due diligence and sale agreement', 'Escrow and handover'].map((t, i) => numCard(i + 1, t, ''))), 'alt')}
${sec(secHead('Prepare', 'Documents checklist') + `<div class="card">${checks(['Trade licence and MOA', 'Last three years of financial statements', 'VAT returns', 'Corporate tax returns', 'Ejari and lease agreement', 'Staff list and end-of-service gratuity schedule', 'Key customer and supplier contracts', 'Asset register'])}</div><p style="margin-top:24px"><a class="btn red" href="valuation.html">Start with a free valuation</a></p>`)}`);

page('buyers.html', 'For buyers', 'Benefits, 8-step buying journey and due diligence checklist.', G, `
${hero('For buyers', 'Find a business that fits', 'Verified opportunities, clear information and a guided path to ownership.')}
${sec(grid(3, [card('Matched opportunities', 'Tell us your criteria and see businesses that fit first.', 'target'), card('Trusted information', 'Verified and Certified valuation reports on selected listings.', 'badge-check'), card('A guided close', 'Offer, due diligence, agreement, escrow and transfer in one place.', 'route')]))}
${sec(secHead('The journey', 'Eight steps to ownership') + grid(4, ['Register', 'Verify identity and proof of funds', 'Set acquisition criteria', 'Browse and review matches', 'Sign the NDA', 'Review data room and ask questions', 'Make a structured offer', 'Due diligence, escrow and transfer'].map((t, i) => numCard(i + 1, t, ''))), 'alt')}
${sec(secHead('Check', 'Due diligence checklist') + `<div class="card">${checks(['Financial statements and management accounts', 'VAT and corporate tax compliance', 'Legal: MOA, shareholder agreements, litigation', 'Licence validity and permitted activities', 'Lease and Ejari terms', 'Staff contracts, visas and gratuity liability', 'Customer and supplier contracts'])}</div><p style="margin-top:24px"><a class="btn red" href="register.html">Register as a buyer</a></p>`)}`);

const P = (n, a, b, c) => `<div class="card"><h3>${n}</h3><div class="price">AED TBC</div><p class="muted">Price to be decided</p><ul class="tick">${[a, b, c].map(x => `<li>${x}</li>`).join('')}</ul><a class="btn navy sm" href="register.html">Get started</a></div>`;
page('pricing.html', 'Pricing', 'Three valuation tiers plus listing and buyer plans; prices shown as "AED TBC".', G, `
${hero('Pricing', 'Simple tiers, prices to be confirmed', 'Final fees will be agreed by MICS. Figures below are placeholders.')}
${sec(secHead('Valuation', 'Choose the depth you need') + grid(3, [
  `<div class="card"><h3>Instant</h3><div class="price">Free</div><p class="muted">Indicative only</p><ul class="tick"><li>Value range in AED</li><li>Business Health Score</li><li>Instant, no documents</li></ul><a class="btn ghost" href="valuation.html">Try it</a></div>`,
  `<div class="card"><h3>Verified</h3><div class="price">AED TBC</div><p class="muted">Paid</p><ul class="tick"><li>Documents checked</li><li>Score breakdown by area</li><li>Eligible for the Verified badge</li></ul><a class="btn navy sm" href="register.html">Choose Verified</a></div>`,
  `<div class="card"><h3>Certified</h3><div class="price">AED TBC</div><p class="muted">Premium</p><ul class="tick"><li>Prepared by a MICS valuer</li><li>Signed report for lenders</li><li>Negotiation support</li></ul><a class="btn navy sm" href="contact.html">Talk to MICS</a></div>`]))}
${sec(secHead('Plans', 'Listing and buyer plans') + grid(3, [P('Seller listing', 'Anonymous listing', 'NDA queue and data room', 'Offer comparison'), P('Buyer', 'Verified access', 'Matches and alerts', 'Deal tracker'), P('Advisor', 'Manage client listings', 'White-label reports', 'Commission tracking')]) + '<p class="muted" style="margin-top:16px">Success fees and escrow partner charges are to be decided.</p>', 'alt')}`);

page('about.html', 'About MICS', 'Short firm overview, approved stats, services and offices.', G, `
${hero('About MICS', 'Partner-led professional services', 'MICS International is a multi-disciplinary professional services firm operating across the UAE\'s premier financial centres, DIFC and ADGM.')}
${sec(secHead('Overview', 'MICS at a glance', 'We serve corporations, family offices and high-net-worth individuals navigating the region\'s evolving regulatory and commercial landscape.') + statGrid)}
${sec(secHead('Services', 'Full-spectrum professional services') + svcGrid, 'alt')}
${sec(secHead('Offices', 'Where to find us') + grid(3, [card('DIFC', 'Dubai International Financial Centre', 'map-pin'), card('DMCC', 'Dubai Multi Commodities Centre', 'map-pin'), card('ADGM', 'Abu Dhabi Global Market', 'map-pin')]) + '<p style="margin-top:24px">Email <a href="mailto:info@mics.ae">info@mics.ae</a> · <a href="https://www.mics.ae">www.mics.ae</a></p>')}`);

page('contact.html', 'Contact', 'Dummy contact form, offices and email.', G, `
${hero('Contact', 'Talk to the MICS team', 'Send a message and a partner will respond.')}
${sec(`<div class="grid g2" style="align-items:start"><div class="card">${form([field('Full name'), field('Email', 'email'), field('Phone', 'tel'), field('I am a', ['Seller', 'Buyer', 'Advisor', 'Other']), '<div class="field" style="grid-column:1/-1"><label for="m">Message</label><textarea id="m"></textarea></div>'], 'Send message', 'Prototype only, no message was sent.')}</div>
<div class="stack"><div class="card"><h3>Offices</h3><p>DIFC, Dubai<br>DMCC, Dubai<br>ADGM, Abu Dhabi</p><p class="muted">Street addresses to be added.</p></div><div class="card"><h3>Email</h3><p style="margin:0"><a href="mailto:info@mics.ae">info@mics.ae</a></p></div></div></div>`)}`);

page('login.html', 'Log in', 'Dummy login with demo accounts for all five roles.', G, `
${hero('Log in', 'Welcome back', 'Choose a demo account below. Any password works.')}
${sec(`<div class="grid g2" style="align-items:start"><div class="card"><form id="loginForm"><div class="field"><label for="email">Email</label><input id="email" type="email" value="seller@demo.mics" required></div><div class="field"><label for="pw">Password</label><input id="pw" type="password" value="demo" required></div><button class="btn red" type="submit">Log in</button> <a href="register.html" style="margin-left:16px">Create an account</a></form></div>
<div class="demo-box"><h3>Demo accounts</h3><p class="muted">Click one to fill the form. Admin and Partner use this same page.</p>
<script>document.write(MICS_USERS.map(function(u){return '<button type="button" data-email="'+u.email+'"><span><b>'+u.label+'</b></span><span class="muted">'+u.email+'</span></button>'}).join(''))</script></div></div>`)}`);

page('register.html', 'Register', 'Role picker cards (Seller, Buyer, Advisor) and a dummy form.', G, `
${hero('Register', 'Create your account', 'Pick how you will use the portal.')}
${sec(`<div class="card" style="max-width:760px"><form id="registerForm"><div class="role-pick">
<label><input type="radio" name="role" value="seller" checked><strong>Seller</strong>I want to value and sell my business.</label>
<label><input type="radio" name="role" value="buyer"><strong>Buyer</strong>I want to find and buy a business.</label>
<label><input type="radio" name="role" value="advisor"><strong>Advisor</strong>I represent clients as a broker or advisor.</label></div>
<div class="form-grid">${field('Full name')}${field('Email', 'email')}${field('Mobile', 'tel')}${field('Password', 'password')}</div>
<label style="font-weight:500"><input type="checkbox" required> I accept the Terms and Privacy Policy</label><div style="height:16px"></div><button class="btn red" type="submit">Create account</button></form><p class="muted" style="margin-top:16px">Prototype only, registering simply opens the matching demo view.</p></div>`)}`);

page('legal.html', 'Legal', 'Placeholder Terms, Privacy and Disclaimer headings.', G, `
${hero('Legal', 'Terms, privacy and disclaimer', 'Placeholder text. Final wording to be supplied by MICS legal counsel.')}
${sec(`<h2 id="terms">Terms of use</h2><p>Placeholder. Terms of use will be added here.</p><h2 id="privacy">Privacy policy</h2><p>Placeholder. The privacy policy will be added here.</p><h2 id="disclaimer">Disclaimer</h2><p>Valuations are indicative estimates and not financial advice. The portal does not hold client money; payments are handled by a licensed escrow partner.</p>`)}`);
