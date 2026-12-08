/* Jimmy's Auto Service — Zero-Build Vanilla JS Engine */
(function () {
  const THEME_KEY = 'jimmys-auto-theme';
  const LANG_KEY = 'jimmys-auto-lang';

  function applyTheme(theme) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_KEY, next);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.textContent = next === 'dark' ? 'Light' : 'Dark';
    }
  }

  function applyLanguage(lang) {
    const next = lang === 'es' ? 'es' : 'en';
    document.documentElement.setAttribute('lang', next);
    localStorage.setItem(LANG_KEY, next);

    document.querySelectorAll('[data-en][data-es]').forEach((el) => {
      el.textContent = el.getAttribute(next === 'es' ? 'data-es' : 'data-en');
    });

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.textContent = next === 'es' ? 'EN' : 'ES';
    }
    updateShopStatus(next);
  }

  function updateShopStatus(lang) {
    const pill = document.getElementById('shop-status-pill');
    if (!pill) return;

    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1..6 = Mon..Sat
    const hour = now.getHours();
    const isOpen = day >= 1 && day <= 6 && hour >= 9 && hour < 17;

    pill.classList.toggle('is-open', isOpen);
    if (isOpen) {
      pill.textContent =
        lang === 'es'
          ? 'Abierto Ahora · Cierra a las 5:00 PM'
          : 'Open Now · Closes at 5:00 PM';
    } else {
      pill.textContent =
        lang === 'es'
          ? 'Lun–Sáb · 9:00 AM – 5:00 PM (Dom Cerrado)'
          : 'Mon–Sat · 9:00 AM – 5:00 PM (Sun Closed)';
    }
  }

  function highlightActiveNav() {
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('#primary-nav a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href === current) {
        link.classList.add('active');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem(THEME_KEY) || 'dark';
    const savedLang = localStorage.getItem(LANG_KEY) || 'en';

    applyTheme(savedTheme);
    applyLanguage(savedLang);
    highlightActiveNav();

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        applyTheme(cur === 'dark' ? 'light' : 'dark');
      });
    }

    const langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const cur = localStorage.getItem(LANG_KEY) || 'en';
        applyLanguage(cur === 'en' ? 'es' : 'en');
      });
    }

    const menuBtn = document.getElementById('mobile-nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (menuBtn && nav) {
      menuBtn.addEventListener('click', () => {
        const open = nav.classList.toggle('nav-open');
        menuBtn.setAttribute('aria-expanded', String(open));
      });
    }

    const form = document.getElementById('service-request-form');
    const status = document.getElementById('form-status');
    if (form && status) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const vehicle = document.getElementById('vehicleInfo').value.trim();
        const service = document.getElementById('serviceType').value;
        const lang = localStorage.getItem(LANG_KEY) || 'en';

        status.classList.add('active');
        if (lang === 'es') {
          status.textContent = `Gracias, ${name}. Su solicitud para ${vehicle} (${service}) está lista. Para confirmación inmediata, llame al (443) 561-6177 y mencione su número ${phone}.`;
        } else {
          status.textContent = `Thanks, ${name}. Your request for ${vehicle} (${service}) is ready. For immediate confirmation, call (443) 561-6177 and reference ${phone}.`;
        }
        form.reset();
      });
    }
  });
})();
