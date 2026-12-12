// SmartHub — progressive enhancements. The site works without JS.
(function () {
  const root = document.documentElement;

  // Theme toggle (initial theme is set by an inline script in <head> to avoid a flash)
  document.querySelectorAll('.theme-toggle').forEach((btn) =>
    btn.addEventListener('click', () => {
      const dark = root.classList.toggle('dark');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    })
  );

  // Mobile menu
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-toggle');
  if (header && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = header.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    header.querySelectorAll('.mobile-nav a').forEach((a) =>
      a.addEventListener('click', () => header.classList.remove('open'))
    );
  }

  // Reveal + chart animations when scrolled into view
  const targets = document.querySelectorAll('.reveal, [data-animate]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('in-view'));
  }

  // Hero stage: tilt slightly toward the pointer
  const stage = document.querySelector('[data-tilt]');
  const fine = matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (stage && fine) {
    const preview = stage.querySelector('.preview');
    const hero = stage.closest('section');
    preview.addEventListener('animationend', () => {
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        preview.style.setProperty('--ry', (x * 6).toFixed(2) + 'deg');
        preview.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
      });
      hero.addEventListener('mouseleave', () => {
        preview.style.setProperty('--ry', '0deg');
        preview.style.setProperty('--rx', '0deg');
      });
    }, { once: true });
  }

  // Tabs (shadcn-style)
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const triggers = group.querySelectorAll('[role="tab"]');
    const select = (tab) => {
      triggers.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    };
    triggers.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = triggers[(i + (e.key === 'ArrowRight' ? 1 : triggers.length - 1)) % triggers.length];
        next.focus(); select(next);
      });
    });
    const hash = location.hash.slice(1);
    const fromHash = hash && group.querySelector(`[aria-controls="panel-${hash}"]`);
    if (fromHash) select(fromHash);
  });

  // Contact form → opens the visitor's mail client (no backend required)
  const form = document.getElementById('contact-form');
  if (form) {
    const t = new URLSearchParams(location.search).get('type');
    if (t) { const r = form.querySelector(`input[name="type"][value="${t}"]`); if (r) r.checked = true; }
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = `[${d.get('type')}] Enquiry from ${d.get('name')}${d.get('company') ? ' — ' + d.get('company') : ''}`;
      const body = [
        `Name: ${d.get('name')}`,
        `Company: ${d.get('company') || '-'}`,
        `Email: ${d.get('email')}`,
        `Phone: ${d.get('phone') || '-'}`,
        `I am a: ${d.get('type')}`,
        `Commodity: ${d.get('commodity') || '-'}`,
        '',
        d.get('message'),
      ].join('\n');
      location.href = 'mailto:info@smarthub.qa?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      const note = form.querySelector('.form-status');
      if (note) note.textContent = 'Opening your email app… If nothing happens, write to info@smarthub.qa.';
    });
  }

  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
