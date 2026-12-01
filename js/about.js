/* About page script: header, reveal and timeline */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var closeDD = function () { $$('.dd').forEach(function (x) { x.classList.remove('open'); }); };

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]'); if (t && window.gtag) gtag('event', t.getAttribute('data-track'));
    if (!e.target.closest('.dd')) closeDD();
    if (e.target.closest('.nav a')) $('#nav').classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDD(); });

  var header = $('#header');
  var sc = function () { header.classList.toggle('shrink', scrollY > 60); };
  addEventListener('scroll', sc, { passive: true }); sc();

  $('#burger').addEventListener('click', function () { var o = $('#nav').classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  $$('.dd-btn').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var d = b.parentElement, o = !d.classList.contains('open'); closeDD();
      d.classList.toggle('open', o); b.setAttribute('aria-expanded', o);
    });
  });
  $$('.lang').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.lang').forEach(function (x) { x.classList.toggle('is-on', x === b); });
      document.body.classList.toggle('ta', b.dataset.lang === 'ta');
      document.documentElement.lang = b.dataset.lang;
    });
  });

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: .15 });
  $$('.rv').forEach(function (el) { io.observe(el); });

  var tl = $('#tl');
  new IntersectionObserver(function (es, o) { if (es[0].isIntersecting) { tl.classList.add('drawn'); o.disconnect(); } }, { threshold: .2 }).observe(tl);
})();