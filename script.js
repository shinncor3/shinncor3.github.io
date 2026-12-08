'use strict';

var menuButton = document.querySelector('.menu-toggle');
var navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', function () {
    var isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menuButton.setAttribute('aria-expanded', 'false');
      navigation.classList.remove('is-open');
    });
  });
}

var year = document.querySelector('#year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}

var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

var progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.appendChild(progress);

var toTop = document.createElement('a');
toTop.className = 'floating-top';
toTop.href = '#top';
toTop.setAttribute('aria-label', 'Back to top');
toTop.textContent = '↑';
document.body.appendChild(toTop);

var header = document.querySelector('.site-header');
var ticking = false;
function onScroll() {
  var max = document.documentElement.scrollHeight - window.innerHeight;
  var y = window.scrollY;
  progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
  toTop.classList.toggle('is-visible', y > 600);
  if (header) header.classList.toggle('is-scrolled', y > 10);
  ticking = false;
}
window.addEventListener('scroll', function () {
  if (!ticking) {
    ticking = true;
    window.requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

if ('IntersectionObserver' in window && !reduceMotion) {
  var revealTargets = document.querySelectorAll('.section-heading, .project-card, .skill-card, .timeline-item, .outside-grid article, .focus-grid > div, .learning-strip, .contact-inner');
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealTargets.forEach(function (el, i) {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', (i % 3) * 70 + 'ms');
    revealObserver.observe(el);
  });
}

if ('IntersectionObserver' in window && navigation) {
  var links = {};
  navigation.querySelectorAll('a[href^="#"]').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var navObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = links[entry.target.id];
      if (!link || !entry.isIntersecting) return;
      Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
      link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(links).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) navObserver.observe(section);
  });
}

if (!reduceMotion) {
  document.querySelectorAll('.project-card').forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', e.clientX - r.left + 'px');
      card.style.setProperty('--my', e.clientY - r.top + 'px');
    });
  });
}
