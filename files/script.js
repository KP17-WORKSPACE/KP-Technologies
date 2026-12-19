(() => {
  const WA = '91XXXXXXXXXX'; // replace with your WhatsApp number, country code first, no + or spaces
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=75`;
  const $ = s => document.querySelector(s);

  const S = [
    {
      k: 'ecommerce', ic: '🛒', need: 'Start selling online', tag: 'E-Commerce platform', t: 'E-Commerce Platforms', n: 'Sell online with a store your customers trust.', img: 'photo-1556742049-0cfed4f6a45d',
      b: ['B2C and B2B storefronts', 'Catalogue, variants and filters', 'Cart, UPI and payment gateway', 'Inventory, orders and accounts'],
      c: ['Storefront design', 'Catalogue and variants', 'Search and filters', 'Cart and checkout', 'UPI and gateways', 'Inventory sync', 'Order tracking', 'Accounts and GST'],
      ui: '<b>Choose size</b><div class="chips"><i>S</i><i class="on">M</i><i>L</i></div><span class="ok">₹ UPI Checkout Paid</span>'
    },
    {
      k: 'erp', ic: '🏭', need: 'Connect daily operations', tag: 'ERP & business management', t: 'ERP Systems', n: 'One system for stock, purchase, billing and branches.', img: 'photo-1553413077-190dd305871c',
      b: ['Inventory and warehouse', 'Purchase and vendor management', 'Billing, invoices and accounts', 'Multi-branch reports'],
      c: ['Stock control', 'Warehouse movement', 'Purchase orders', 'Vendor records', 'GST invoices', 'Accounts', 'Branch reports', 'User roles'],
      ui: '<b>Warehouse Stock Synced</b><small>Pune · 1,240 items</small><br><span class="ok">GST Invoice #2041 Synced</span>'
    },
    {
      k: 'crm', ic: '📇', need: 'Organise leads & follow-ups', tag: 'CRM & sales workflows', t: 'CRM Software', n: 'Never lose a lead or forget a follow-up.', img: 'photo-1522071820081-009f0129c71c',
      b: ['Lead capture and assignment', 'Pipeline and reminders', 'Sales tracking', 'Conversion dashboards'],
      c: ['Lead capture', 'Auto assignment', 'Pipeline stages', 'Follow-up reminders', 'Quotes and proposals', 'Sales tracking', 'Conversion reports', 'Team dashboards'],
      ui: '<b>Pipeline Stage</b><div class="mini"><span>Lead</span><span>Proposal</span><span class="won">Won ✓</span></div>'
    },
    {
      k: 'hrms', ic: '👥', need: 'Simplify team & HR work', tag: 'HRMS & employee portal', t: 'HRMS Portals', n: 'Attendance, leave and payroll inputs in one place.', img: 'photo-1600880292203-757bb62b4baf',
      b: ['Attendance and leave', 'Payroll inputs and records', 'Onboarding and documents', 'Roles, approvals and reports'],
      c: ['Attendance', 'Leave requests', 'Payroll inputs', 'Payroll records', 'Onboarding', 'Document storage', 'Approval flows', 'HR reports'],
      ui: '<b>Leave request · 2 days</b><small>Anita S. · Mar 12–13</small><br><button>Approve</button><button>Reject</button>'
    },
    {
      k: 'websites', ic: '🌐', need: 'Build a site that converts', tag: 'Corporate, product or campaign site', t: 'Custom & Promotional Websites', n: 'Fast, clear websites that turn visitors into enquiries.', img: 'photo-1498050108023-c5249f4df085',
      b: ['Corporate and product sites', 'Campaign landing pages', 'SEO and responsive UI', 'Forms, analytics and CMS'],
      c: ['Corporate sites', 'Product pages', 'Landing pages', 'Mobile-first design', 'SEO basics', 'Contact forms', 'Analytics setup', 'Easy content editing'],
      ui: '<b>Performance <span class="ok">98</span></b><small>Mobile · Tablet · Desktop</small>'
    },
    {
      k: 'startup', ic: '💡', need: 'Turn an idea into a product', tag: 'MVP & process innovation', t: 'Startup Idea & Innovation', n: 'Test your idea with a real product, not a pitch deck.', img: 'photo-1531482615713-2afd69097998',
      b: ['MVP planning', 'Prototype and architecture', 'Workflow automation', 'Integrations and deployment'],
      c: ['Idea validation', 'MVP planning', 'Prototype', 'Architecture', 'Workflow automation', 'API integrations', 'Deployment', 'Post-launch support'],
      ui: '<b>Idea → Prototype → <span class="ok">Live MVP</span></b><div class="mini"><span class="won">✓</span><span class="won">✓</span><span>3</span></div>'
    }
  ];
  const H = [{ l: '01 E-Commerce', i: 0, c: '<span class="ok">₹ UPI · Order Confirmed</span><small>Order #1082 · ₹4,990</small>' }, { l: '02 ERP', i: 1, c: '<span class="ok">GST Invoice Synced</span><small>Stock updated across 3 branches</small>' }, { l: '03 CRM', i: 2, c: '<span class="ok">New Lead Assigned</span><small>Rohit M. · Follow-up 4:30 pm</small>' }];

  // render
  $('#menu').innerHTML = S.map(s => `<a href="#sol-${s.k}">${s.t}</a>`).join('');
  $('#flinks').innerHTML = S.map(s => `<li><a href="#sol-${s.k}">${s.t}</a></li>`).join('');
  $('#needs').innerHTML = S.map(s => `<button class="card need glow rv" data-go="sol-${s.k}"><span class="ic" aria-hidden="true">${s.ic}</span><h3>${s.need}</h3><span>${s.tag}</span></button>`).join('');
  const img = (id, alt = '') => `<img src="${U(id)}" alt="${alt}" loading="lazy" width="900" height="560" onerror="this.style.opacity=0">`;
  $('#svc').innerHTML = S.map((s, i) => `<article class="card svc glow rv"><div class="ph16">${img(s.img)}<span class="mono">S-0${i + 1}</span></div><div class="svc-b"><h3>${s.t}</h3><p>${s.n}</p><ul class="ticks">${s.b.map(x => `<li>${x}</li>`).join('')}</ul><a class="tl" data-wa="Hi KP Technologies, I would like to discuss ${s.t}.">Discuss ${s.t.split(' ')[0]} ↗</a></div></article>`).join('');
  $('#sols').innerHTML = S.map((s, i) => `<article class="sol rv" id="sol-${s.k}"><div><p class="mono idx">0${i + 1}</p><h3>${s.t}</h3><p>${s.n}</p><ul class="caps ticks">${s.c.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn sec sm" href="#callback" data-pick="${s.t}">Discuss ${s.t.split(' ')[0]} ↗</a></div><div class="vis tilt"><div class="frame">${img(s.img, s.t)}<div class="scrim"></div><div class="fl">${s.ui}</div></div></div></article>`).join('');
  const sel = $('select[name=need]'); S.forEach(s => sel.add(new Option(s.need + ' · ' + s.t, s.t))); sel.add(new Option('Not sure yet', 'Not sure yet'));

  // WhatsApp links (generic + service-specific)
  const wire = () => document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || 'Hi KP Technologies, I would like to discuss a project.'); a.target = '_blank'; a.rel = 'noopener' }); wire();

  // hero tabs
  const tabs = $('#htabs'); tabs.innerHTML = H.map((h, n) => `<button role="tab" aria-selected="${!n}" data-n="${n}">${h.l}</button>`).join('');
  const hi = $('#himg'), hc = $('#hcard');
  const show = n => { const h = H[n]; hi.style.opacity = .2; setTimeout(() => { hi.src = U(S[h.i].img); hi.alt = S[h.i].t; hi.style.opacity = 1 }, 150); hc.innerHTML = h.c;[...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', j === n)) };
  hi.style.transition = 'opacity .3s'; show(0); hi.src = U(S[0].img);
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.n) };
  let t = 0; const auto = setInterval(() => show(t = (t + 1) % 3), 6000); tabs.addEventListener('click', () => clearInterval(auto));

  // selector + pick service
  document.addEventListener('click', e => {
    const n = e.target.closest('[data-go]'); if (n) document.getElementById(n.dataset.go).scrollIntoView({ behavior: 'smooth' });
    const p = e.target.closest('[data-pick]'); if (p) sel.value = p.dataset.pick;
    const b = e.target.closest('.fl button'); if (b) { const f = b.closest('.fl'); f.innerHTML = `<b class="ok">${b.textContent === 'Approve' ? 'Approved ✓' : 'Rejected'}</b><small>Anita S. notified</small>` }
  });

  // 3D tilt (desktop only)
  const mq = matchMedia('(min-width:769px) and (prefers-reduced-motion:no-preference)');
  document.querySelectorAll('.tilt').forEach(el => {
    const f = el.querySelector('.frame'), base = f.classList.contains('x') ? 0 : null;
    el.addEventListener('mousemove', e => { if (!mq.matches) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; f.style.setProperty('--ry', (x * 14) + 'deg'); f.style.setProperty('--rx', (-y * 10) + 'deg') });
    el.addEventListener('mouseleave', () => { f.style.removeProperty('--ry'); f.style.removeProperty('--rx') })
  });

  // reveal
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  // FAQ
  const Q = [['How long does a project usually take?', 'A focused website or MVP often takes 3–6 weeks. ERP, CRM or e-commerce builds usually run 6–14 weeks depending on scope. You get a clear timeline with milestones before we start.'],
  ['Do you build custom software or use ready-made modules?', 'Both. We reuse proven modules where they fit and build custom parts where your workflow is different, so you don’t pay for what you don’t need.'],
  ['Can you connect ERP, CRM, HRMS and e-commerce?', 'Yes. We can scope a single solution or plan connected modules so sales, inventory, finance and people data stay in sync.'],
  ['How quickly will someone call me back?', 'We aim to call within one working day, in the time slot you choose in the form.'],
  ['Do you provide support after launch?', 'Yes. We offer monitoring, fixes and improvements through support plans, or on request as your needs grow.'],
  ['Can I start with a smaller budget or subscription model?', 'Yes. We can plan a phased build, starting with the most important module, or an ongoing subscription. We’ll discuss options on the call.']];
  $('#acc').innerHTML = Q.map((q, i) => `<div><button aria-expanded="false" aria-controls="a${i}" id="q${i}">${q[0]}</button><div class="pn" id="a${i}" role="region" aria-labelledby="q${i}"><p>${q[1]}</p></div></div>`).join('');
  $('#acc').onclick = e => { const b = e.target.closest('button'); if (!b) return; const o = b.getAttribute('aria-expanded') === 'true'; b.setAttribute('aria-expanded', !o); b.nextElementSibling.classList.toggle('open', !o) };

  // form -> WhatsApp
  const form = $('#form'), err = $('#err');
  form.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form)); const name = (d.name || '').trim(), ph = (d.phone || '').replace(/\D/g, '');
    const bad = !name ? 'Please enter your full name.' : !/^[6-9]\d{9}$/.test(ph) ? 'Enter a valid 10-digit Indian mobile number.' : !d.need ? 'Please choose what you need.' : !d.time ? 'Please choose a call time.' : !d.ok ? 'Please tick the consent box so we can contact you.' : '';
    err.textContent = bad; if (bad) return;
    const msg = `Hi KP Technologies, please call me back.\nName: ${name}\nPhone: +91 ${ph}\nNeed: ${d.need}\nCall time: ${d.time}${d.msg.trim() ? `\nDetails: ${d.msg.trim()}` : ''}`;
    window.open(wa(msg), '_blank', 'noopener');
  });
})();
