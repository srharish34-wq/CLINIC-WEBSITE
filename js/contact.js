/* Contact page: header, open-now status, form */
(function () {
  'use strict';
  var WHATSAPP = '919092099779'; // clinic WhatsApp number
  function sendWhatsApp(lines) { window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank'); }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- Open-now status (sample timings; keep in sync with the table) ---------- */
  var T = { 0: [], 1: [[9, 13], [17, 20]], 2: [[9, 13], [17, 20]], 3: [[9, 13], [17, 20]], 4: [[9, 13], [17, 20]], 5: [[9, 13], [17, 20]], 6: [[9, 14]] };
  var fmt = function (h) { return (h % 12 || 12) + ':00 ' + (h < 12 ? 'AM' : 'PM'); };
  function status() {
    var p = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { return p.filter(function (x) { return x.type === t; })[0].value; };
    var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday'));
    var now = (+g('hour') % 24) + (+g('minute')) / 60, el = $('#status'), slots = T[day], open = null, next = null;
    slots.forEach(function (s) { if (now >= s[0] && now < s[1]) open = s; else if (now < s[0] && !next) next = s; });
    el.classList.toggle('open', !!open);
    el.textContent = open ? 'Open now · until ' + fmt(open[1]) : next ? 'Closed now · opens today at ' + fmt(next[0]) : 'Closed now · see timings below';
    $$('#tt tr').forEach(function (r) { r.classList.toggle('today', +r.dataset.d === day); });
  }
  status(); setInterval(status, 60000);

  /* ---------- Enquiry form ---------- */
  var form = $('#ctForm'), msg = $('#msg');
  form.elements.message.addEventListener('input', function () { $('#cc').textContent = this.value.length + ' / 500'; });
  form.addEventListener('submit', function (e) {
    e.preventDefault(); msg.textContent = '';
    if (form.elements.website.value) return;
    var ok = true;
    ['name', 'phone', 'message'].forEach(function (n) {
      var f = form.elements[n], v = f.value.trim() !== '';
      if (n === 'phone') v = /^[6-9]\d{9}$/.test(f.value.trim());
      f.classList.toggle('err', !v); if (!v) ok = false;
    });
    var em = form.elements.email, ev = !em.value || /^\S+@\S+\.\S+$/.test(em.value.trim());
    em.classList.toggle('err', !ev); if (!ev) ok = false;
    if (!form.elements.consent.checked) { ok = false; msg.textContent = 'Please tick the consent box so we can contact you.'; }
    else if (!ok) msg.textContent = 'Please fix the highlighted fields. Mobile number must be 10 digits.';
    if (!ok) return;
    sendWhatsApp(['*New enquiry – Vadivam Clinic website*', 'Name: ' + form.elements.name.value.trim(), 'Mobile: ' + form.elements.phone.value.trim(), 'Email: ' + (em.value.trim() || '-'), 'Message: ' + form.elements.message.value.trim()]);
    msg.textContent = 'Thank you. WhatsApp is opening with your message. Please press Send there, and our team will call you back within one working day.';
    form.reset(); $('#cc').textContent = '0 / 500'; if (window.gtag) gtag('event', 'form_submit', { form: 'contact' });
  });

  /* ---------- Header and page behaviour ---------- */
  var closeDD = function () { $$('.dd').forEach(function (x) { x.classList.remove('open'); }); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]'); if (t && window.gtag) gtag('event', t.getAttribute('data-track'));
    if (!e.target.closest('.dd')) closeDD();
    if (e.target.closest('.nav a')) $('#nav').classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDD(); });
  var header = $('#header'), sc = function () { header.classList.toggle('shrink', scrollY > 60); };
  addEventListener('scroll', sc, { passive: true }); sc();
  $('#burger').addEventListener('click', function () { var o = $('#nav').classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  $$('.dd-btn').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var d = b.parentElement, o = !d.classList.contains('open'); closeDD(); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }); });
  $$('.lang').forEach(function (b) { b.addEventListener('click', function () { $$('.lang').forEach(function (x) { x.classList.toggle('is-on', x === b); }); document.body.classList.toggle('ta', b.dataset.lang === 'ta'); document.documentElement.lang = b.dataset.lang; }); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .15 });
  $$('.rv').forEach(function (el) { io.observe(el); });
})();