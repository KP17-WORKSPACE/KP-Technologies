(() => {
  const WA = '917774843561';
  const wa = message => `https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
  const $ = selector => document.querySelector(selector);

  const slides = [
    { label: '01 E-Commerce', src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=75', alt: 'E-Commerce Platforms', card: '<b>Order confirmed</b><small>UPI checkout · Order #1082 · ₹4,990</small>' },
    { label: '02 ERP', src: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=75', alt: 'ERP Systems', card: '<b>Warehouse stock synced</b><small>Stock updated across 3 branches</small>' },
    { label: '03 CRM', src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=75', alt: 'CRM Software', card: '<b>New lead assigned</b><small>Rohit M. · Follow-up 4:30 pm</small>' }
  ];

  document.querySelectorAll('[data-wa]').forEach(link => {
    link.href = wa(link.dataset.wa || 'Hi KP Technologies, I would like to discuss a project.');
    link.target = '_blank';
    link.rel = 'noopener';
    link.insertAdjacentHTML('afterbegin', '<img class="wa-icon" src="https://kptechnologies.org/assets/whatsapp.svg" alt="">');
  });

  const tabs = $('#htabs'), image = $('#himg'), card = $('#hcard');
  tabs.innerHTML = slides.map((slide, index) => `<button role="tab" aria-selected="${index === 0}" data-index="${index}">${slide.label}</button>`).join('');
  const showSlide = index => {
    const slide = slides[index];
    image.style.opacity = '.2';
    setTimeout(() => { image.src = slide.src; image.alt = slide.alt; image.style.opacity = '1'; }, 150);
    card.innerHTML = slide.card;
    [...tabs.children].forEach((button, buttonIndex) => button.setAttribute('aria-selected', buttonIndex === index));
  };
  showSlide(0);
  tabs.addEventListener('click', event => {
    const button = event.target.closest('button[data-index]');
    if (button) { showSlide(Number(button.dataset.index)); clearInterval(slideTimer); }
  });
  let slideIndex = 0;
  const slideTimer = setInterval(() => showSlide(slideIndex = (slideIndex + 1) % slides.length), 6000);

  const needSelect = $('select[name=need]'), dialog = $('#contact-options'), dialogWhatsApp = $('#contact-whatsapp');
  document.addEventListener('click', event => {
    const contactLink = event.target.closest('[data-contact]');
    if (contactLink) {
      event.preventDefault();
      const need = contactLink.dataset.contact;
      dialog.dataset.need = need;
      $('#contact-title').textContent = `Discuss ${need}`;
      $('#contact-context').textContent = 'Choose the way that works best for you.';
      dialogWhatsApp.href = wa(`Hi KP Technologies, I would like to discuss ${need}.`);
      dialog.showModal();
    }

    if (event.target.closest('#contact-form')) {
      needSelect.value = dialog.dataset.need || '';
      dialog.close();
      $('#callback').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => $('input[name=contact]').focus(), 400);
    }

    const pick = event.target.closest('[data-pick]');
    if (pick) needSelect.value = pick.dataset.pick;

    const approve = event.target.closest('.fl button');
    if (approve) {
      const infoCard = approve.closest('.fl');
      infoCard.innerHTML = `<b class="ok">${approve.textContent === 'Approve' ? 'Approved ✓' : 'Rejected'}</b><small>Anita S. notified</small>`;
    }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });

  const motionQuery = matchMedia('(min-width:769px) and (prefers-reduced-motion:no-preference)');
  document.querySelectorAll('.tilt').forEach(element => {
    const frame = element.querySelector('.frame');
    element.addEventListener('mousemove', event => {
      if (!motionQuery.matches) return;
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      frame.style.setProperty('--ry', `${x * 14}deg`);
      frame.style.setProperty('--rx', `${-y * 10}deg`);
    });
    element.addEventListener('mouseleave', () => { frame.style.removeProperty('--ry'); frame.style.removeProperty('--rx'); });
  });

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(element => revealObserver.observe(element));

  $('#acc').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    button.nextElementSibling.classList.toggle('open', !open);
  });

  const form = $('#form'), error = $('#err');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const name = (data.name || '').trim(), contact = (data.contact || '').trim();
    const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || /^[6-9]\d{9}$/.test(contact.replace(/\D/g, ''));
    const message = !name ? 'Please enter your full name.' : !validContact ? 'Enter a valid email or 10-digit Indian mobile number.' : !data.need ? 'Please choose what you need.' : !data.time ? 'Please choose a call time.' : !data.ok ? 'Please tick the consent box so we can contact you.' : '';
    error.textContent = message;
    if (message) return;
    const details = (data.msg || '').trim();
    const text = `Hi KP Technologies, please get back to me.\nName: ${name}\nContact: ${contact}\nNeed: ${data.need}\nCall time: ${data.time}${details ? `\nDetails: ${details}` : ''}`;
    window.open(wa(text), '_blank', 'noopener');
  });

  const root = document.documentElement, themeButton = $('#theme'), themeColor = $('meta[name=theme-color]');
  const setTheme = theme => {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#080a0d' : '#ffffff');
  };
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('kp-theme', theme); } catch (_) { }
  });
})();
