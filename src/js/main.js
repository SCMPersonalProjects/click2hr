/*
 * Site behaviour. The page works without this file; it only adds:
 *  1. the phone menu toggle
 *  2. Previous / Next buttons for the testimonials carousel (phones and tablets)
 *  3. the current year in the footer
 *  4. fade-up of sections as they scroll into view
 */
(function () {
  'use strict';

  // 1. Phone menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 2. Testimonials carousel: scroll one card at a time
  var track = document.querySelector('.testimonials__track');
  if (track) {
    var step = function (direction) {
      var card = track.querySelector('.quote-card');
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      track.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
    };
    document.querySelectorAll('[data-carousel]').forEach(function (button) {
      button.addEventListener('click', function () {
        step(button.getAttribute('data-carousel') === 'next' ? 1 : -1);
      });
    });
  }

  // 4. Scroll reveal. Skipped when the visitor prefers less motion.
  var revealItems = document.querySelectorAll('[data-reveal]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (revealItems.length && 'IntersectionObserver' in window && !reduceMotion) {
    document.documentElement.classList.add('js');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px' });
    revealItems.forEach(function (item) { revealObserver.observe(item); });
  }

  // 3. Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
