/**
 * Supul Pushpakumara , portfolio behaviour
 *
 * Keeps the original section model: the hero collapses into a fixed bar and one
 * section is revealed at a time. Adds staggered in-section reveals, an accessible
 * mindset tablist, and mobile-nav state handling.
 */
(function () {
  "use strict";

  var COLLAPSE_MS = 320;

  var select = function (el, all) {
    return all ? Array.prototype.slice.call(document.querySelectorAll(el))
               : document.querySelector(el);
  };

  var header = select('#header');
  var navbar = select('#navbar');
  var navToggle = select('.mobile-nav-toggle');
  var navLinks = select('#navbar .nav-link', true);
  var sections = select('main section, body > section', true);
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
   * Reveal-on-scroll inside the open section
   * ---------------------------------------------------------------- */
  var REVEAL_SELECTOR = [
    '.lead-text', '.profile-body > p', '.pull-quote', '.mindset',
    '.role-head', '.role-summary', '.track', '.stint-list', '.role-past > .track-stack',
    '.section-lede', '.stack-row',
    '.paper-kicker', '.paper-lead h3', '.paper-sub', '.paper-body',
    '.paper-facts', '.paper-tags', '.paper-meta', '.plate',
    '.writing', '.oss', '.case', '.archive',
    '.bg-col > *',
    '.cta-line', '.cta-link', '.refs', '.colophon'
  ].join(',');

  sections.forEach(function (section) {
    var items = section.querySelectorAll(REVEAL_SELECTOR);
    var group = null;
    var index = 0;

    Array.prototype.forEach.call(items, function (item) {
      item.classList.add('reveal');
      // restart the stagger at each new parent so long lists don't pile up delay
      if (item.parentNode !== group) {
        group = item.parentNode;
        index = 0;
      }
      item.style.setProperty('--i', Math.min(index++, 6));
    });
  });
  });

  /* A rAF-throttled rect check rather than IntersectionObserver: only one
   * section is on screen at a time, so the cost is negligible, and it behaves
   * identically in every rendering context. */
  var pending = [];
  var ticking = false;

  function checkReveals() {
    ticking = false;
    var fold = window.innerHeight * 0.92;
    var still = [];

    // Nothing can scroll into view past the end of the document, so anything
    // still pending at the bottom is revealed outright.
    var atBottom = window.innerHeight + window.scrollY >=
                   document.documentElement.scrollHeight - 2;

    for (var i = 0; i < pending.length; i++) {
      if (atBottom || pending[i].getBoundingClientRect().top < fold) {
        pending[i].classList.add('is-in');
      } else {
        still.push(pending[i]);
      }
    }

    pending = still;
  }

  function requestCheck() {
    if (ticking || !pending.length) return;
    ticking = true;
    window.requestAnimationFrame(checkReveals);
  }

  window.addEventListener('scroll', requestCheck, { passive: true });
  window.addEventListener('resize', requestCheck);

  function playReveals(section) {
    var items = Array.prototype.slice.call(section.querySelectorAll('.reveal'));

    if (prefersReduced.matches) {
      items.forEach(function (item) { item.classList.add('is-in'); });
      pending = [];
      return;
    }

    items.forEach(function (item) { item.classList.remove('is-in'); });
    pending = items;
    checkReveals();
  }

  function resetReveals() {
    pending = [];
  }

  /* ------------------------------------------------------------------
   * Section switching
   * ---------------------------------------------------------------- */
  function setActiveLink(hash) {
    navLinks.forEach(function (link) {
      var isActive = link.getAttribute('href') === hash;
      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function hideAllSections() {
    sections.forEach(function (section) {
      section.classList.remove('section-show');
      resetReveals();
    });
  }

  function showSection(section) {
    hideAllSections();
    section.classList.add('section-show');
    playReveals(section);
  }

  function goHome() {
    header.classList.remove('header-top');
    hideAllSections();
    setActiveLink('#header');
    currentHash = '#header';
  }

  var currentHash = '#header';

  function openSection(hash) {
    var section = document.querySelector(hash);
    if (!section) return;

    currentHash = hash;
    setActiveLink(hash);

    if (hash === '#header') {
      goHome();
      window.scrollTo({ top: 0, behavior: prefersReduced.matches ? 'auto' : 'smooth' });
      return;
    }

    if (!header.classList.contains('header-top')) {
      header.classList.add('header-top');
      window.setTimeout(function () { showSection(section); }, COLLAPSE_MS);
    } else {
      showSection(section);
    }

    window.scrollTo({ top: 0, behavior: prefersReduced.matches ? 'auto' : 'smooth' });
  }

  /* ------------------------------------------------------------------
   * Mobile navigation
   * ---------------------------------------------------------------- */
  function setToggleIcon(open) {
    var use = navToggle && navToggle.querySelector('use');
    if (use) use.setAttribute('href', open ? '#i-x' : '#i-menu');
  }

  function closeMobileNav() {
    if (!navbar || !navbar.classList.contains('navbar-mobile')) return;
    navbar.classList.remove('navbar-mobile');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    setToggleIcon(false);
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = navbar.classList.toggle('navbar-mobile');
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      setToggleIcon(open);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMobileNav();
  });

  if (navbar) {
    navbar.addEventListener('click', function (e) {
      if (e.target === navbar) closeMobileNav();
    });
  }

  /* ------------------------------------------------------------------
   * Link wiring , nav plus any in-page CTA marked .nav-link
   * ---------------------------------------------------------------- */
  select('.nav-link', true).forEach(function (link) {
    link.addEventListener('click', function (e) {
      var hash = this.hash;
      if (!hash || !document.querySelector(hash)) return;

      e.preventDefault();
      closeMobileNav();

      // one history entry per section, so browser back/forward walks the site
      if (history.pushState && hash !== currentHash) {
        history.pushState(null, '', hash);
      }

      openSection(hash);
    });
  });

  /* Keep the view in step with the address bar , back/forward, or an edited hash */
  function syncFromLocation() {
    var hash = window.location.hash || '#header';
    if (hash === currentHash) return;
    if (hash !== '#header' && !document.querySelector(hash)) return;
    closeMobileNav();
    openSection(hash);
  }

  window.addEventListener('popstate', syncFromLocation);
  window.addEventListener('hashchange', syncFromLocation);

  /* Deep link on load */
  window.addEventListener('load', function () {
    var hash = window.location.hash;
    if (!hash || hash === '#header') return;

    var section = document.querySelector(hash);
    if (!section) return;

    header.classList.add('header-top');
    currentHash = hash;
    setActiveLink(hash);
    window.setTimeout(function () { showSection(section); }, COLLAPSE_MS);
    window.scrollTo({ top: 0, behavior: 'auto' });
  });

  /* ------------------------------------------------------------------
   * Engineering mindset , accessible tablist
   * ---------------------------------------------------------------- */
  (function mindset() {
    var root = select('#mindset');
    if (!root) return;

    var tabs = Array.prototype.slice.call(root.querySelectorAll('.mindset-tab'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('.mindset-panel'));
    var segments = Array.prototype.slice.call(root.querySelectorAll('.meter-track i'));
    var meterIndex = root.querySelector('.meter-index');
    if (!tabs.length) return;

    function activate(index, focusTab) {
      tabs.forEach(function (tab, i) {
        var on = i === index;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
      });

      panels.forEach(function (panel, i) {
        var on = i === index;
        panel.hidden = !on;
        panel.classList.toggle('is-active', on);
      });

      segments.forEach(function (segment, i) {
        segment.classList.toggle('is-on', i <= index);
      });

      if (meterIndex) {
        meterIndex.textContent = ('0' + (index + 1)).slice(-2) + ' / 07';
      }

      if (focusTab) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(i, false); });

      tab.addEventListener('keydown', function (e) {
        var horizontal = window.matchMedia('(max-width: 760px)').matches;
        var next = horizontal ? 'ArrowRight' : 'ArrowDown';
        var prev = horizontal ? 'ArrowLeft' : 'ArrowUp';

        if (e.key === next) {
          e.preventDefault();
          activate((i + 1) % tabs.length, true);
        } else if (e.key === prev) {
          e.preventDefault();
          activate((i - 1 + tabs.length) % tabs.length, true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          activate(0, true);
        } else if (e.key === 'End') {
          e.preventDefault();
          activate(tabs.length - 1, true);
        }
      });
    });
  })();

})();
