(function () {
  'use strict';

  var root = document.documentElement;

  // ---- Navigation: shadow on scroll + mobile menu ----
  var nav = document.getElementById('site-nav');
  var toggle = document.getElementById('nav-toggle');
  var links = document.getElementById('nav-links');

  function onScroll() {
    if (nav) nav.classList.toggle('is-scrolled', window.scrollY > 4);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    root.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setMenu(!root.classList.contains('nav-open')); });
  }
  if (links) {
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 760) setMenu(false); });

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // ---- Work filters ----
  document.querySelectorAll('.segment').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var section = btn.closest('section');
      var grid = section && section.querySelector('[data-filter-grid]');
      var segments = btn.parentNode.querySelectorAll('.segment');
      var filter = btn.getAttribute('data-filter');
      segments.forEach(function (s) {
        var active = s === btn;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-selected', String(active));
      });
      if (!grid) return;
      grid.classList.toggle('is-filtered', filter !== 'all');
      grid.querySelectorAll('.card').forEach(function (card) {
        var show = filter === 'all' || card.getAttribute('data-group') === filter;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });

  // ---- Footer year ----
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
