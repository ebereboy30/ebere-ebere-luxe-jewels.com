// Mobile navigation, FAQ accordion, enquiry email and subtle scroll reveals.
(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  const closeMenu = () => {
    if (!menuButton || !nav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('is-open');
  };
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!open));
      menuButton.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') === 'true';
      const answer = button.nextElementSibling;
      button.setAttribute('aria-expanded', String(!expanded));
      button.querySelector('span').textContent = expanded ? '+' : '−';
      if (expanded) answer.setAttribute('hidden', '');
      else answer.removeAttribute('hidden');
    });
  });

  // Package links preselect the relevant service in the contact form.
  const packageSelect = document.getElementById('package');
  document.querySelectorAll('[data-package]').forEach(link => {
    link.addEventListener('click', () => {
      if (packageSelect) packageSelect.value = link.dataset.package;
    });
  });

  // No backend is used: the completed enquiry opens in the visitor's email app.
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const subject = encodeURIComponent('AI Jewelry Video Project Enquiry — ' + data.get('brand'));
      const body = encodeURIComponent(
        'Jewelry brand: ' + data.get('brand') + '\n' +
        'Contact email: ' + data.get('email') + '\n' +
        'Service: ' + data.get('package') + '\n\n' +
        'Project brief:\n' + data.get('brief')
      );
      window.location.href = 'mailto:uwanduebere4@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
})();
