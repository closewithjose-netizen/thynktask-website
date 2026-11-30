// ThynkTask LLC — site behaviour. Progressive enhancement only.
(function () {
  'use strict';

  // --- Mobile navigation ---------------------------------------------------
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // --- Mark the current page in the nav ------------------------------------
  // aria-current is already set in the HTML. This is a fallback that also
  // copes with the extensionless URLs the host serves (/services, not
  // /services.html), which the previous version of this script missed.
  var slug = function (path) {
    return (path || '').split('/').pop().replace(/\.html$/, '') || 'index';
  };
  var here = slug(location.pathname);
  Array.prototype.forEach.call(document.querySelectorAll('.nav a, .header-cta a[href]'), function (a) {
    if (slug(a.getAttribute('href')) === here) a.setAttribute('aria-current', 'page');
  });

  // --- Hero timeline: check off completed deadlines one by one -------------
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.timeline li.done');
  Array.prototype.forEach.call(items, function (li, i) {
    if (reduce) { li.classList.add('checked'); return; }
    setTimeout(function () { li.classList.add('checked'); }, 450 + i * 420);
  });
})();
