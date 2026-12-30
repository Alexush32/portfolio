let currentLang = 'es';
const openCases = new Set([0]);
let prevExpOpen = false;
let mobileMenuOpen = false;

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || '';
}

function renderCases() {
  const container = document.getElementById('cases-container');
  if (!container) return;

  container.innerHTML = casesData.map((item, idx) => {
    const c = item[currentLang];
    const isOpen = openCases.has(idx);
    return `
      <article class="case-item ${isOpen ? 'is-open' : ''}">
        <div class="case-card glass-surface">
          <button type="button" class="case-trigger" onclick="toggleCase(${idx})" aria-expanded="${isOpen}">
            <span class="case-head-text">
              <span class="case-context">${c.context}</span>
              <span class="case-title">${c.title}</span>
            </span>
            <span class="case-toggle-label">${isOpen ? t('case.close') : t('case.open')}</span>
          </button>
          <div class="case-body">
            <div class="case-grid">
              <div class="case-block">
                <span class="case-block-label">${c.labels[0]}</span>
                <p>${c.challenge}</p>
              </div>
              <div class="case-block">
                <span class="case-block-label">${c.labels[1]}</span>
                <p>${c.solution}</p>
              </div>
              <div class="case-block">
                <span class="case-block-label">${c.labels[2]}</span>
                <p>${c.result}</p>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function toggleCase(idx) {
  if (openCases.has(idx)) {
    openCases.delete(idx);
  } else {
    openCases.add(idx);
  }
  renderCases();
}

const PROJECT_ICONS = [
  // Arte & Portfolio (marco de galería)
  `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9.5" r="1.5"></circle><path d="m21 16-5-5-6 6-3-3-4 4"></path></svg>`,
  // Comunidad & Eventos (vídeo / producción)
  `<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m10 9.5 5 2.5-5 2.5z"></path></svg>`,
  // Funnels & E-commerce (checkout / ticket)
  `<svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9H7.5L5 3H2"></path><circle cx="9.5" cy="19.5" r="1.5"></circle><circle cx="17.5" cy="19.5" r="1.5"></circle></svg>`,
  // Sistemas -> Apps IA (microchip / automatización)
  `<svg viewBox="0 0 24 24"><rect x="7" y="7" width="10" height="10" rx="2"></rect><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"></path></svg>`
];

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projectsData.map((item, idx) => {
    const p = item[currentLang];
    const iconSvg = PROJECT_ICONS[idx] || PROJECT_ICONS[0];
    const linkHtml = p.url
      ? `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-link">${p.linkText}</a>`
      : '';
    return `
      <article class="project-card reveal is-visible" style="--delay: ${idx * 70}ms;">
        <div>
          <div class="project-top">
            <span class="project-tag-wrap">
              <span class="project-icon" aria-hidden="true">${iconSvg}</span>
              <span class="project-tag">${p.tag}</span>
            </span>
            <span class="project-status">${p.status}</span>
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
        </div>
        ${linkHtml}
      </article>
    `;
  }).join('');
}

function renderTimelineRows(list) {
  return list.map((item) => {
    const r = item[currentLang];
    return `
      <article class="timeline-row">
        <div class="timeline-meta">
          <span class="timeline-date">${r.date}</span>
          <span class="timeline-loc">${r.loc}</span>
        </div>
        <div>
          <h3 class="timeline-role">${r.role}</h3>
          <div class="timeline-company">${r.company}</div>
          <p class="timeline-desc">${r.desc}</p>
        </div>
      </article>
    `;
  }).join('');
}

function renderExperience() {
  const mainEl = document.getElementById('timeline-main');
  const prevEl = document.getElementById('timeline-prev');
  if (mainEl) mainEl.innerHTML = renderTimelineRows(mainTimeline);
  if (prevEl) prevEl.innerHTML = renderTimelineRows(prevTimeline);
  updatePrevExpButton();
}

function updatePrevExpButton() {
  const wrap = document.getElementById('prev-exp-wrap');
  const trigger = document.getElementById('prev-exp-trigger');
  const label = document.getElementById('prev-exp-label');
  const icon = document.getElementById('prev-exp-icon');
  if (!wrap || !trigger || !label || !icon) return;

  wrap.classList.toggle('is-open', prevExpOpen);
  trigger.setAttribute('aria-expanded', String(prevExpOpen));
  label.textContent = prevExpOpen ? t('prev.close') : t('prev.open');
  icon.textContent = prevExpOpen ? '↑' : '↓';
}

function togglePrevExp() {
  prevExpOpen = !prevExpOpen;
  updatePrevExpButton();
}

function renderStackAndCredentials() {
  const stackGrid = document.getElementById('stack-grid');
  if (stackGrid) {
    stackGrid.innerHTML = stackColumns.map((col, idx) => {
      const c = col[currentLang];
      return `
        <div class="stack-col reveal is-visible" style="--delay: ${idx * 70}ms;">
          <h3 class="stack-heading">${c.title}</h3>
          <ul class="stack-list">
            ${c.items.map((entry) => `<li>${entry}</li>`).join('')}
          </ul>
        </div>
      `;
    }).join('');
  }

  const eduList = document.getElementById('education-list');
  if (eduList) {
    eduList.innerHTML = educationData[currentLang].map((e) => `
      <li>
        <strong>${e.title}</strong>
        <span class="cred-sub">${e.school}</span>
      </li>
    `).join('');
  }

  const langList = document.getElementById('languages-list');
  if (langList) {
    langList.innerHTML = languagesData[currentLang].map((l) => `
      <li>
        <strong>${l.name}</strong>
        <span class="cred-sub">${l.level}</span>
      </li>
    `).join('');
  }
}

function syncAriaLabels() {
  const brandLink = document.getElementById('brand-link');
  const mainNav = document.getElementById('main-nav');
  const mobileNav = document.getElementById('mobile-nav');
  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const mobileBtn = document.getElementById('mobile-toggle');
  const backTopBtn = document.getElementById('back-to-top');

  if (brandLink) brandLink.setAttribute('aria-label', t('aria.brand'));
  if (mainNav) mainNav.setAttribute('aria-label', t('aria.mainNav'));
  if (mobileNav) mobileNav.setAttribute('aria-label', t('aria.mobileNav'));
  if (langBtn) langBtn.setAttribute('aria-label', t('aria.langToggle'));
  if (themeBtn) themeBtn.setAttribute('aria-label', t('aria.themeToggle'));
  if (backTopBtn) {
    backTopBtn.setAttribute('aria-label', t('aria.backTop'));
    backTopBtn.setAttribute('title', t('aria.backTop'));
  }
  if (mobileBtn) {
    mobileBtn.setAttribute('aria-label', mobileMenuOpen ? t('aria.menuClose') : t('aria.menuOpen'));
    mobileBtn.setAttribute('aria-expanded', String(mobileMenuOpen));
  }
}

const FLAG_SVGS = {
  es: `<svg viewBox="0 0 24 16" class="flag-svg"><rect width="24" height="16" rx="2" fill="#AA151B"></rect><rect y="4" width="24" height="8" fill="#F1BF00"></rect></svg>`,
  en: `<svg viewBox="0 0 24 16" class="flag-svg"><clipPath id="uk-clip"><rect width="24" height="16" rx="2"/></clipPath><g clip-path="url(#uk-clip)"><rect width="24" height="16" fill="#012169"/><path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" stroke-width="3.2"/><path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" stroke-width="1.4"/><path d="M12 0v16M0 8h24" stroke="#FFFFFF" stroke-width="5"/><path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="2.8"/></g></svg>`
};

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  if (i18n[lang]['meta.title']) {
    document.title = i18n[lang]['meta.title'];
  }

  const langFlag = document.getElementById('lang-flag');
  if (langFlag && FLAG_SVGS[lang]) langFlag.innerHTML = FLAG_SVGS[lang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (i18n[lang][key] !== undefined) {
      el.textContent = i18n[lang][key];
    }
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (i18n[lang][key] !== undefined) {
      el.innerHTML = i18n[lang][key];
    }
  });

  const cvBtn = document.getElementById('hero-cv-btn');
  if (cvBtn) {
    cvBtn.setAttribute('href', lang === 'en' ? './CV_Alex_Gaibor_ATS_EN.pdf' : './CV_Alex_Gaibor_ATS.pdf');
  }

  const waMsg = lang === 'en'
    ? 'Hi%20Alex%2C%20I%20saw%20your%20website%20and%20would%20like%20to%20connect.'
    : 'Hola%20Alex%2C%20he%20visto%20tu%20web%20y%20me%20gustar%C3%ADa%20hablar%20contigo.';
  const waHref = 'https://wa.me/34618057946?text=' + waMsg;
  const heroWa = document.getElementById('hero-wa-btn');
  const contactWa = document.getElementById('contact-wa-btn');
  if (heroWa) heroWa.setAttribute('href', waHref);
  if (contactWa) contactWa.setAttribute('href', waHref);

  const copyBtn = document.getElementById('copy-btn');
  if (copyBtn) copyBtn.textContent = t('copy.default');

  renderCases();
  renderProjects();
  renderExperience();
  renderStackAndCredentials();
  syncAriaLabels();
}

function toggleLang() {
  setLang(currentLang === 'es' ? 'en' : 'es');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem('ag-theme', theme);
  } catch (_) {}

  const photo = document.getElementById('hero-photo');
  const fallback = document.getElementById('photo-fallback');
  if (photo) {
    photo.style.display = 'block';
    photo.src = theme === 'dark' ? './foto.jpg' : './foto2.jpg';
  }
  if (fallback) fallback.style.display = 'none';
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = current === 'dark' ? 'light' : 'dark';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduced && typeof document.startViewTransition === 'function') {
    document.startViewTransition(() => {
      applyTheme(next);
    });
  } else {
    document.documentElement.classList.add('theme-fading');
    applyTheme(next);
    setTimeout(() => {
      document.documentElement.classList.remove('theme-fading');
    }, 560);
  }
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem('ag-theme');
  } catch (_) {}
  applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark');
}

function toggleMobileMenu() {
  mobileMenuOpen = !mobileMenuOpen;
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) drawer.classList.toggle('open', mobileMenuOpen);
  syncAriaLabels();
}

function closeMobileMenu() {
  mobileMenuOpen = false;
  const drawer = document.getElementById('mobile-drawer');
  if (drawer) drawer.classList.remove('open');
  syncAriaLabels();
}

function showPhotoFallback() {
  const photo = document.getElementById('hero-photo');
  const fallback = document.getElementById('photo-fallback');
  if (photo) photo.style.display = 'none';
  if (fallback) fallback.style.display = 'flex';
}

function copyEmail() {
  const btn = document.getElementById('copy-btn');
  const email = 'info@alexgaibor.es';
  const markDone = () => {
    if (!btn) return;
    btn.textContent = t('copy.done');
    setTimeout(() => {
      btn.textContent = t('copy.default');
    }, 2000);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(markDone).catch(markDone);
  } else {
    markDone();
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initMotionAndScroll() {
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const backTopBtn = document.getElementById('back-to-top');
  const heroInner = document.getElementById('hero-inner');
  const heroSection = document.getElementById('hero-section');

  // Scroll Reveal
  if (!reduced && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal-ready');
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });

    els.forEach((el) => observer.observe(el));

    window.addEventListener('hashchange', () => {
      els.forEach((el) => el.classList.add('is-visible'));
    });
  }

  // Sticky Hero subtle parallax recession + Back-to-top visibility
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = window.scrollY || window.pageYOffset || 0;

      if (backTopBtn) {
        backTopBtn.classList.toggle('visible', y > 420);
      }

      if (!reduced && heroInner && heroSection && window.innerWidth > 900) {
        const h = heroSection.offsetHeight || 640;
        const progress = Math.min(Math.max(y / h, 0), 1);
        const scale = 1 - progress * 0.045;
        const opacity = 1 - progress * 0.55;
        heroInner.style.transform = `scale(${scale.toFixed(4)})`;
        heroInner.style.opacity = opacity.toFixed(3);
      } else if (heroInner) {
        heroInner.style.transform = '';
        heroInner.style.opacity = '';
      }

      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
}

function initScrollSpy() {
  const sectionIds = ['enfoque', 'casos', 'proyectos', 'trayectoria', 'stack', 'contacto'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const navLinks = Array.from(document.querySelectorAll('#main-nav a, #mobile-nav a'));

  const setActive = (activeId) => {
    navLinks.forEach((link) => {
      const target = (link.getAttribute('href') || '').replace('#', '');
      link.classList.toggle('is-active', Boolean(activeId && target === activeId));
    });
  };

  let spyTicking = false;
  const updateSpy = () => {
    if (spyTicking) return;
    spyTicking = true;
    window.requestAnimationFrame(() => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      let currentId = '';

      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 40) {
        currentId = 'contacto';
      } else {
        for (const sec of sections) {
          if (sec.getBoundingClientRect().top <= 180) {
            currentId = sec.id;
          }
        }
      }

      setActive(currentId);
      spyTicking = false;
    });
  };

  window.addEventListener('scroll', updateSpy, { passive: true });
  window.addEventListener('resize', updateSpy, { passive: true });
  updateSpy();
}

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setLang('es');
  initMotionAndScroll();
  initScrollSpy();
});
