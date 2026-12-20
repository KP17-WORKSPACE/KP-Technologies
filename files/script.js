(() => {
  const WA = '91XXXXXXXXXX'; // replace with your WhatsApp number, country code first, no + or spaces
  const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  const $ = s => document.querySelector(s);

  const H = [{ l: '01 E-Commerce', src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=75', alt: 'E-Commerce Platforms', c: '<span class="ok">₹ UPI · Order Confirmed</span><small>Order #1082 · ₹4,990</small>' }, { l: '02 ERP', src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=75', alt: 'ERP Systems', c: '<span class="ok">GST Invoice Synced</span><small>Stock updated across 3 branches</small>' }, { l: '03 CRM', src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=75', alt: 'CRM Software', c: '<span class="ok">New Lead Assigned</span><small>Rohit M. · Follow-up 4:30 pm</small>' }];

  // WhatsApp links (generic + service-specific)
  const wire = () => document.querySelectorAll('[data-wa]').forEach(a => { a.href = wa(a.dataset.wa || 'Hi KP Technologies, I would like to discuss a project.'); a.target = '_blank'; a.rel = 'noopener'; a.insertAdjacentHTML('afterbegin', '<svg class="wa-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.5.9.9-3.4-.2-.4A9.8 9.8 0 1 1 12 21Zm5.4-7.3c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.2-.3.2-.6.1a8 8 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5s0-.4 0-.5-.7-1.7-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4s-1 1-1 2.5 1.1 2.9 1.3 3.1a11 11 0 0 0 4.2 3.7c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z"/></svg>'); }); wire();

  // hero tabs
  const tabs = $('#htabs'); tabs.innerHTML = H.map((h, n) => `<button role="tab" aria-selected="${!n}" data-n="${n}">${h.l}</button>`).join('');
  const hi = $('#himg'), hc = $('#hcard');
  const show = n => { const h = H[n]; hi.style.opacity = .2; setTimeout(() => { hi.src = h.src; hi.alt = h.alt; hi.style.opacity = 1 }, 150); hc.innerHTML = h.c;[...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', j === n)) };
  hi.style.transition = 'opacity .3s'; show(0); hi.src = H[0].src;
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) show(+b.dataset.n) };
  let t = 0; const auto = setInterval(() => show(t = (t + 1) % 3), 6000); tabs.addEventListener('click', () => clearInterval(auto));

  // Keep the form selection in sync with service links.
  const sel = $('select[name=need]');
  document.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]'); if (p) sel.value = p.dataset.pick;
    const button = e.target.closest('.fl button'); if (button) { const card = button.closest('.fl'); card.innerHTML = `<b class="ok">${button.textContent === 'Approve' ? 'Approved ✓' : 'Rejected'}</b><small>Anita S. notified</small>`; }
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

  // FAQ accordion
  $('#acc').onclick = e => { const button = e.target.closest('button'); if (!button) return; const open = button.getAttribute('aria-expanded') === 'true'; button.setAttribute('aria-expanded', !open); button.nextElementSibling.classList.toggle('open', !open); };
  // form -> WhatsApp
  const form = $('#form'), err = $('#err');
  form.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(form)); const name = (d.name || '').trim(), ph = (d.phone || '').replace(/\D/g, '');
    const bad = !name ? 'Please enter your full name.' : !/^[6-9]\d{9}$/.test(ph) ? 'Enter a valid 10-digit Indian mobile number.' : !d.need ? 'Please choose what you need.' : !d.time ? 'Please choose a call time.' : !d.ok ? 'Please tick the consent box so we can contact you.' : '';
    err.textContent = bad; if (bad) return;
    const msg = `Hi KP Technologies, please call me back.\nName: ${name}\nPhone: +91 ${ph}\nNeed: ${d.need}\nCall time: ${d.time}${d.msg.trim() ? `\nDetails: ${d.msg.trim()}` : ''}`;
    window.open(wa(msg), '_blank', 'noopener');
  });

  // theme toggle (light default, choice remembered)
  const root = document.documentElement, tg = $('#theme'), mc = document.querySelector('meta[name=theme-color]');
  const setTheme = m => { root.dataset.theme = m; tg.setAttribute('aria-pressed', m === 'dark'); tg.setAttribute('aria-label', m === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'); if (mc) mc.setAttribute('content', m === 'dark' ? '#080a0d' : '#ffffff') };
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  tg.addEventListener('click', () => { const m = root.dataset.theme === 'dark' ? 'light' : 'dark'; setTheme(m); try { localStorage.setItem('kp-theme', m) } catch (e) { } });
})();
