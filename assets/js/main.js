/* ==========================================================================
   Liong.Work — client-side Markdown rendering and small UI niceties.
   No framework, no build step: each section fetches its Markdown source from
   content/ and renders it with the vendored marked.js build.
   ========================================================================== */

(function () {
  'use strict';

  var THEME_KEY = 'liong-theme';
  var root = document.documentElement;

  /* Theme toggle --------------------------------------------------------- */

  function prefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function currentTheme() {
    return root.dataset.theme === 'dark' || root.dataset.theme === 'light'
      ? root.dataset.theme
      : (prefersDark() ? 'dark' : 'light');
  }

  function setTheme(theme) {
    root.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) { /* Private mode; the theme just will not persist. */ }
    updateToggle();
  }

  var toggle = document.getElementById('theme-toggle');

  function updateToggle() {
    if (!toggle) return;
    var dark = currentTheme() === 'dark';
    toggle.textContent = dark ? '\u2600' : '\u263D';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    toggle.setAttribute('title', toggle.getAttribute('aria-label'));
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
    });
    updateToggle();
  }

  /* Footer year ---------------------------------------------------------- */

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Email links (assembled at runtime to keep scrapers slightly busy) ---- */

  document.querySelectorAll('.js-email').forEach(function (link) {
    var user = link.dataset.user;
    var domain = link.dataset.domain;
    if (!user || !domain) return;
    link.href = 'mailto:' + user + '@' + domain;
  });

  /* Markdown rendering --------------------------------------------------- */

  /**
   * Wrap every <h3> and the nodes that follow it into an <article
   * class="entry">, so each project / publication renders as a card while
   * the Markdown sources stay plain and easy to edit.
   */
  function groupEntries(container) {
    var children = Array.prototype.slice.call(container.children);
    var entry = null;

    children.forEach(function (child) {
      if (child.tagName === 'H3') {
        entry = document.createElement('article');
        entry.className = 'entry';
        container.insertBefore(entry, child);
        entry.appendChild(child);
      } else if (entry) {
        entry.appendChild(child);
      }
    });
  }

  /** Open links inside rendered Markdown in a new tab. */
  function externalizeLinks(container) {
    container.querySelectorAll('a[href^="http"]').forEach(function (link) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  }

  function showError(container, source, error) {
    container.innerHTML = '';
    var message = document.createElement('p');
    message.className = 'error';
    message.textContent =
      'Could not load ' + source + ' (' + (error && error.message ? error.message : 'unknown error') + '). ' +
      'If you are opening this page directly from disk, serve it over HTTP instead — for example ' +
      'with "python3 -m http.server".';
    container.appendChild(message);
  }

  async function renderMarkdown(container) {
    var source = container.dataset.md;
    if (!source) return;

    try {
      container.setAttribute('aria-busy', 'true');
      var response = await fetch(source, { headers: { Accept: 'text/markdown, text/plain' } });
      if (!response.ok) {
        throw new Error('HTTP ' + response.status + ' ' + response.statusText);
      }

      var markdown = await response.text();
      if (!window.marked || typeof window.marked.parse !== 'function') {
        throw new Error('the Markdown renderer failed to load');
      }

      container.innerHTML = window.marked.parse(markdown, {
        mangle: false,
        headerIds: false,
        gfm: true,
        breaks: false
      });

      groupEntries(container);
      externalizeLinks(container);
    } catch (error) {
      showError(container, source, error);
    } finally {
      container.removeAttribute('aria-busy');
    }
  }

  document.querySelectorAll('[data-md]').forEach(renderMarkdown);

  /* Active section in the navigation ------------------------------------ */

  var navLinks = {};
  document.querySelectorAll('.site-nav a[href^="#"]').forEach(function (link) {
    navLinks[link.getAttribute('href').slice(1)] = link;
  });

  var sections = ['about', 'projects', 'publications']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(navLinks).forEach(function (id) {
          navLinks[id].classList.toggle('is-active', id === entry.target.id);
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    sections.forEach(function (section) { observer.observe(section); });
  }
})();
