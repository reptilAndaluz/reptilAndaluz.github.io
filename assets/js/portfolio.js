(function () {
  'use strict';

  const THEME_KEY = 'portfolio-theme';
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const menu = document.getElementById('theme-dropdown-menu');
  const activeIcon = document.getElementById('theme-active-icon');
  const liveStatus = document.getElementById('theme-status');
  const optionBtns = Array.from(document.querySelectorAll('.theme-option-btn'));

  const icons = {
    light:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
    dark:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>',
    system:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>',
  };

  function getSystemPreference() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function announceStatus(message) {
    if (liveStatus) {
      liveStatus.textContent = message;
    }
  }

  function applyTheme(setting, announce) {
    const resolved = setting === 'system' ? getSystemPreference() : setting;
    document.documentElement.setAttribute('data-theme', resolved);
    document.documentElement.setAttribute('data-theme-setting', setting);
    try {
      localStorage.setItem(THEME_KEY, setting);
    } catch (e) {}

    if (activeIcon) {
      activeIcon.innerHTML = icons[setting] || icons.system;
    }

    if (toggleBtn) {
      const labelMap = { light: 'claro', dark: 'oscuro', system: 'según el sistema' };
      toggleBtn.setAttribute(
        'aria-label',
        'Seleccionar tema (actualmente: ' + (labelMap[setting] || setting) + ')'
      );
    }

    optionBtns.forEach(function (btn) {
      const isSelected = btn.getAttribute('data-theme-value') === setting;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });

    if (announce) {
      const msgMap = {
        light: 'Tema cambiado a modo claro.',
        dark: 'Tema cambiado a modo oscuro.',
        system:
          'Tema configurado según el sistema (' + (resolved === 'dark' ? 'oscuro' : 'claro') + ').',
      };
      announceStatus(msgMap[setting] || 'Tema actualizado.');
    }
  }

  function setMenuOpen(open) {
    if (!menu || !toggleBtn) return;
    menu.classList.toggle('hidden', !open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  var initialSetting = 'system';
  try {
    initialSetting = localStorage.getItem(THEME_KEY) || 'system';
  } catch (e) {}
  applyTheme(initialSetting, false);

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
    var saved = 'system';
    try {
      saved = localStorage.getItem(THEME_KEY) || 'system';
    } catch (e) {}
    if (saved === 'system') {
      applyTheme('system', true);
    }
  });

  if (toggleBtn && menu && optionBtns.length) {
    toggleBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = !menu.classList.contains('hidden');
      setMenuOpen(!isOpen);
      if (!isOpen) {
        var activeBtn = optionBtns.find(function (b) {
          return b.classList.contains('active');
        });
        (activeBtn || optionBtns[0]).focus();
      }
    });

    optionBtns.forEach(function (btn, idx) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        applyTheme(btn.getAttribute('data-theme-value'), true);
        setMenuOpen(false);
        toggleBtn.focus();
      });

      btn.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          optionBtns[(idx + 1) % optionBtns.length].focus();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          optionBtns[(idx - 1 + optionBtns.length) % optionBtns.length].focus();
        } else if (e.key === 'Home') {
          e.preventDefault();
          optionBtns[0].focus();
        } else if (e.key === 'End') {
          e.preventDefault();
          optionBtns[optionBtns.length - 1].focus();
        }
      });
    });

    document.addEventListener('click', function (e) {
      if (!menu.contains(e.target) && !toggleBtn.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  // Botón de copiado rápido de correo electrónico con feedback accesible
  document.querySelectorAll('[data-copy-email]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var email = btn.getAttribute('data-copy-email');
      var labelEl = btn.querySelector('.copy-email-label');
      if (!email || !navigator.clipboard || !navigator.clipboard.writeText) return;

      navigator.clipboard
        .writeText(email)
        .then(function () {
          btn.classList.add('copied');
          if (labelEl) {
            labelEl.textContent = '¡Correo copiado!';
          }
          announceStatus('Correo ' + email + ' copiado al portapapeles.');
          setTimeout(function () {
            btn.classList.remove('copied');
            if (labelEl) {
              labelEl.textContent = 'Copiar correo';
            }
          }, 2000);
        })
        .catch(function () {});
    });
  });

  // Scroll spy para resaltar la sección activa en la barra de navegación
  (function initScrollSpy() {
    var navLinks = document.querySelectorAll('.header-nav a.nav-link[href^="#"]');
    if (!navLinks.length || !('IntersectionObserver' in window)) return;

    var sections = [];
    navLinks.forEach(function (link) {
      var targetId = link.getAttribute('href').slice(1);
      var el = document.getElementById(targetId);
      if (el) sections.push(el);
    });

    if (!sections.length) return;

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.id;
            navLinks.forEach(function (link) {
              var isCurrent = link.getAttribute('href') === '#' + id;
              link.classList.toggle('active', isCurrent);
              if (
                isCurrent &&
                link.parentElement &&
                link.parentElement.classList.contains('header-nav-links')
              ) {
                link.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
              }
            });
          }
        });
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  })();

  // Filtro por bloque para el listado de ejercicios DWECL (dwecl/index.html)
  (function initExerciseFilters() {
    var filterButtons = Array.from(document.querySelectorAll('.exercise-filters-bar .filter-pill'));
    var cards = Array.from(document.querySelectorAll('#ejercicios-dwecl .exercise-card'));
    var emptyT2 = document.getElementById('exercises-empty-t2');
    if (!filterButtons.length || !cards.length) return;

    var counts = { all: cards.length, t1: 0, katas: 0, clase: 0, t2: 0 };
    cards.forEach(function (card) {
      var cat = card.getAttribute('data-category');
      if (cat && Object.prototype.hasOwnProperty.call(counts, cat)) {
        counts[cat] += 1;
      }
    });

    Object.keys(counts).forEach(function (key) {
      var badge = document.querySelector('[data-filter-count="' + key + '"]');
      if (!badge) return;
      if (key === 't2' && counts.t2 === 0) {
        badge.textContent = 'Próx.';
      } else {
        badge.textContent = String(counts[key]);
      }
    });

    function applyFilter(filterKey, announce) {
      var validKeys = ['all', 't1', 'katas', 'clase', 't2'];
      var selected = validKeys.indexOf(filterKey) !== -1 ? filterKey : 'all';
      var visibleCount = 0;

      cards.forEach(function (card) {
        var matches = selected === 'all' || card.getAttribute('data-category') === selected;
        card.classList.toggle('is-hidden', !matches);
        if (matches) visibleCount += 1;
      });

      if (emptyT2) {
        emptyT2.classList.toggle('is-hidden', !(selected === 't2' && visibleCount === 0));
      }

      filterButtons.forEach(function (btn) {
        var isActive = btn.getAttribute('data-filter') === selected;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });

      try {
        var url = new URL(window.location);
        if (selected === 'all') {
          url.searchParams.delete('filtro');
        } else {
          url.searchParams.set('filtro', selected);
        }
        window.history.replaceState({}, '', url);
      } catch (e) {}

      if (announce) {
        var labelMap = {
          all: 'todos los ejercicios',
          t1: 'los ejercicios del primer trimestre',
          katas: 'las katas de JavaScript',
          clase: 'las prácticas de clase',
          t2: 'los próximos ejercicios del segundo trimestre',
        };
        announceStatus(
          'Mostrando ' + visibleCount + ' elementos en ' + (labelMap[selected] || selected) + '.'
        );
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'), true);
      });
    });

    var initialFilter = 'all';
    try {
      var param = new URLSearchParams(window.location.search).get('filtro');
      if (param) initialFilter = param;
    } catch (e) {}
    applyFilter(initialFilter, false);
  })();
})();
