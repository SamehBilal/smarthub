// SmartHub — small progressive enhancements. Site works without JS.
(function () {
  // Mobile nav
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  if (nav && toggle) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    document.querySelectorAll('.mobile-menu a').forEach((a) =>
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        document.body.style.overflow = '';
      })
    );
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Window tabs
  document.querySelectorAll('[data-tabs]').forEach((win) => {
    const tabs = win.querySelectorAll('[role="tab"]');
    const panels = win.querySelectorAll('[role="tabpanel"]');
    tabs.forEach((tab) =>
      tab.addEventListener('click', () => {
        tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
        panels.forEach((p) => (p.hidden = true));
        tab.setAttribute('aria-selected', 'true');
        const panel = win.querySelector('#' + tab.getAttribute('aria-controls'));
        if (panel) panel.hidden = false;
      })
    );
  });

  // Contact form → opens the visitor's mail client (no backend required)
  const form = document.querySelector('#contact-form');
  if (form) {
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
      window.location.href =
        'mailto:info@smarthub.qa?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      const note = form.querySelector('.form-status');
      if (note) note.textContent = 'Opening your email app… If nothing happens, write to info@smarthub.qa.';
    });
  }

  // Footer year
  document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));
})();
