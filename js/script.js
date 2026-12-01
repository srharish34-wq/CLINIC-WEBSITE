/* Vadivam – home page script */
(function () {
  'use strict';
  var WHATSAPP = '919092099779'; // clinic WhatsApp number
  function sendWhatsApp(lines) { window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lines.join('\n')), '_blank'); }
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  /* ---------- DATA ---------- */
  var SP = [
    ['Plastic, Aesthetic & Reconstructive Surgery','plastic-surgery','Expert surgical care to restore form and function, and to enhance natural features, led by Dr S Narayanamurthy.',['Reconstructive microsurgery','Aesthetic procedures','Scar and wound care','Hand and burn reconstruction']],
    ['Dental Care & Implants','dental-care','Preventive and restorative dentistry, with prosthodontics and implants by Prof. Dr. T. Ranjani.',['Check-ups and scaling','Fillings and root canals','Crowns, bridges and dentures','Dental implants']],
    ['Paediatrics','paediatrics','Gentle, parent-friendly care for newborns through teenagers.',['Fever, cough and infections','Growth and development checks','Vaccinations as per IAP schedule','Nutrition and feeding advice']],
    ['General Medicine','general-medicine','Your first point of contact for everyday health concerns and long-term conditions.',['Fever and infections','Blood pressure and thyroid','Digestive problems','Routine adult check-ups']],
    ['Diabetes Care','diabetes-care','Steady follow-up that helps you understand your numbers and protect your health.',['Type 1 and type 2 diabetes','HbA1c and sugar monitoring','Diet and lifestyle counselling','Early complication screening']],
    ['Women\'s Health','womens-health','Private, respectful care for every stage of life.',['Periods and PCOS','Pregnancy care','Wellness check-ups','Hormonal concerns']],
    ['Dermatology','dermatology','We diagnose the cause first, then treat skin, hair and nail concerns with evidence-based care.',['Acne and scarring','Eczema and fungal infections','Pigmentation','Hair fall and dandruff']]
  ];
  var REV = [
    ['Priya R.','My son was nervous, but the doctor was patient and gentle. Vaccination went smoothly.'],['Karthik S.','Clean clinic, short wait and a clear explanation of my dental treatment.'],['Meenakshi V.','The team listened to my concerns without rushing me. Felt cared for.'],['Arun K.','Appointment confirmation came on WhatsApp within minutes. Very convenient.'],['Lakshmi N.','Close to home and easy to reach from Mogappair. Doctors explain everything well.'],['Suresh B.','Got my root canal done comfortably. The dentist explained each step first.'],['Divya M.','Our baby\'s check-ups are always handled kindly. Highly reassuring for new parents.'],['Rajesh P.','No unnecessary tests. The doctor advised only what was needed.'],['Anitha G.','Consultation for my scar was thoughtful and honest. Clear options explained.'],['Mohan T.','Well organised clinic. Follow-up visits pick up exactly where we left off.'],['Sangeetha L.','Friendly staff and a calm waiting area. My kids were comfortable.'],['Vignesh A.','Dental implant consultation was detailed and pressure-free.'],['Kavitha D.','Doctor took time to review my reports and answered all my questions.'],['Balaji R.','Booking online took less than a minute. Smooth experience.'],['Nandhini S.','Very hygienic and private consultation rooms. I felt at ease.'],['Ramesh C.','Good follow-up for my father\'s routine check-ups. Patient and respectful.'],['Janani K.','Our whole family visits here. One clinic for every need.'],['Gopal M.','Prompt service and fair consultation fees. Would recommend to neighbours.'],['Revathi P.','The doctor was warm with my daughter and explained the plan to me clearly.'],['Senthil V.','Great experience from reception to consultation. Easy to find and park.']
  ];
  var BLOG = [
    ['Child Health','Is your child\'s vaccination up to date?','A simple guide to the IAP schedule and when to visit.'],
    ['Dental','How often should you get a dental check-up?','Why six-monthly visits prevent bigger problems.'],
    ['Skin & Surgery','Caring for a scar: what helps and what doesn\'t','Practical steps for healing wounds and reducing scarring.'],
    ['Diabetes','Understanding your HbA1c report','What the number means and how to improve it.'],
    ['Seasonal','Fever in children: when to worry','Warning signs that need a doctor\'s visit.'],
    ['Dental','Dental implants: what to expect','From consultation to the final crown, explained simply.']
  ];
  var FAQ = [
    ['Do I need an appointment?','Appointments are recommended to avoid waiting. Walk-ins are seen subject to the doctor\'s availability.'],
    ['What should I bring on my first visit?','A photo ID, previous prescriptions and reports, a list of current medicines, and your insurance card if you have one. For children, bring the vaccination card.'],
    ['Can I reschedule or cancel?','Yes. Please inform us at least 2 hours before your slot.'],
    ['Do you handle emergencies?','We are an outpatient clinic. For emergencies, call 108 or go to the nearest hospital immediately.'],
    ['Is my medical information kept private?','Yes. Your records are used only for your care and are not shared without your consent, except where the law requires.']
  ];

  /* ---------- RENDER ---------- */
  $('#spMenu').innerHTML = SP.map(function (s) { return '<a href="specialities/' + s[1] + '.html">' + esc(s[0]) + '</a>'; }).join('');
  $('#spFoot').innerHTML = SP.map(function (s) { return '<a href="specialities/' + s[1] + '.html">' + esc(s[0]) + '</a>'; }).join('');
  $('#spList').innerHTML = SP.map(function (s) {
    return '<article class="sp-row rv"><div class="sp-img"><img src="images/sp-' + s[1] + '.jpg" alt="' + esc(s[0]) + ' at Vadivam Clinic, Anna Nagar" loading="lazy" onerror="this.remove()">' + esc(s[0].charAt(0)) + '</div><div><h3>' + esc(s[0]) + '</h3><p>' + esc(s[2]) + '</p><ul>' +
      s[3].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><a class="btn btn-gold" href="specialities/' + s[1] + '.html">Learn more</a></div></article>';
  }).join('');
  $('select[name=speciality]').innerHTML += SP.map(function (s) { return '<option>' + esc(s[0]) + '</option>'; }).join('') + '<option>Health Checkup</option>';

  var rv = REV.map(function (r) { return '<div class="rc"><p>“' + esc(r[1]) + '”</p><b>' + esc(r[0]) + '</b><small>Anna Nagar · Sample review</small></div>'; }).join('');
  $('#rev').innerHTML = rv + rv;
  $('#faq').innerHTML = FAQ.map(function (f) { return '<div class="fq"><button aria-expanded="false">' + esc(f[0]) + '</button><div><p>' + esc(f[1]) + '</p></div></div>'; }).join('');

  var TABS = {
    'General Medicine':['Fever lasts more than three days','Persistent tiredness, weight change or breathlessness','Blood pressure or sugar readings are consistently high'],
    'Diabetes Care':['You feel unusually thirsty, tired or pass urine often','Family history of diabetes and you are above 30','A wound is slow to heal'],
    'Paediatrics':['Your baby has a fever with unusual sleepiness or poor feeding','A child has breathing difficulty','You are unsure whether vaccines are up to date'],
    'Dermatology':['A rash persists beyond two weeks','A mole changes in size or colour','Hair is thinning rapidly'],
    'Dental Care':['Tooth pain or swelling','Gums bleed when brushing','A tooth is chipped or broken','It has been over six months since your last check-up'],
    'Plastic Surgery':['A wound or scar is slow to heal or causing concern','You want advice on reconstructive or aesthetic options','An injury needs specialist assessment']
  };
  var tb = $('#tabs'), tp = $('#tabp');
  function tab(k) {
    $$('button', tb).forEach(function (b) { b.classList.toggle('on', b.textContent === k); b.setAttribute('aria-selected', b.textContent === k); });
    tp.innerHTML = '<ul>' + TABS[k].map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul><a class="btn btn-gold" href="#book">Book Appointment</a>';
  }
  Object.keys(TABS).forEach(function (k) { var b = document.createElement('button'); b.textContent = k; b.setAttribute('role', 'tab'); b.onclick = function () { tab(k); }; tb.appendChild(b); });
  tab('General Medicine');

  /* ---------- BEHAVIOUR ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]'); if (t && window.gtag) gtag('event', t.getAttribute('data-track'));
    var d = e.target.closest('[data-doc]'); if (d) $('select[name=doctor]').value = d.getAttribute('data-doc');
    var f = e.target.closest('.fq button');
    if (f) { var p = f.parentElement, o = !p.classList.contains('open'); p.classList.toggle('open', o); f.setAttribute('aria-expanded', o); f.nextElementSibling.style.maxHeight = o ? f.nextElementSibling.scrollHeight + 'px' : 0; }
    var g = e.target.closest('.gal .gi'); if (g && g.querySelector('img')) { var lb = $('#lb'); $('img', lb).src = g.dataset.src; $('img', lb).alt = g.dataset.cap; lb.hidden = false; }
    if (e.target.closest('#lb')) $('#lb').hidden = true;
    if (!e.target.closest('.dd')) $$('.dd').forEach(function (x) { x.classList.remove('open'); });
    if (e.target.closest('.nav a')) $('#nav').classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { $('#lb').hidden = true; $$('.dd').forEach(function (x) { x.classList.remove('open'); }); } });

  var header = $('#header');
  var sc = function () { header.classList.toggle('shrink', scrollY > 60); }; addEventListener('scroll', sc, { passive: true }); sc();
  $('#burger').addEventListener('click', function () { var o = $('#nav').classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  $$('.dd-btn').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var d = b.parentElement, o = !d.classList.contains('open'); $$('.dd').forEach(function (x) { x.classList.remove('open'); }); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }); });
  $$('.lang').forEach(function (b) { b.addEventListener('click', function () { $$('.lang').forEach(function (x) { x.classList.toggle('is-on', x === b); }); document.body.classList.toggle('ta', b.dataset.lang === 'ta'); document.documentElement.lang = b.dataset.lang; }); });

  // scroll reveal + counters
  var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .15 });
  $$('.rv').forEach(function (el) { io.observe(el); });
  var co = new IntersectionObserver(function (es) {
    es.forEach(function (en) {
      if (!en.isIntersecting) return; co.unobserve(en.target);
      var el = en.target, to = +el.dataset.count, t0 = null;
      (function tick(t) { t0 = t0 || t; var p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(to * p); if (p < 1) requestAnimationFrame(tick); })(performance.now());
    });
  }, { threshold: .6 });
  $$('[data-count]').forEach(function (el) { co.observe(el); });

  // booking form
  var form = $('#bookForm'), msg = $('#msg');
  form.elements.date.min = new Date().toISOString().split('T')[0];
  form.addEventListener('submit', function (e) {
    e.preventDefault(); msg.textContent = '';
    if (form.elements.website.value) return;
    var ok = true;
    ['name', 'phone', 'speciality', 'date'].forEach(function (n) {
      var f = form.elements[n], v = f.value.trim() !== '';
      if (n === 'phone') v = /^[6-9]\d{9}$/.test(f.value.trim());
      f.classList.toggle('err', !v); if (!v) ok = false;
    });
    if (!form.elements.consent.checked) { ok = false; msg.textContent = 'Please tick the consent box so we can contact you.'; }
    else if (!ok) msg.textContent = 'Please fix the highlighted fields. Mobile number must be 10 digits.';
    if (!ok) return;
    var data = {}; ['name', 'phone', 'speciality', 'doctor', 'date', 'time', 'reason', 'first'].forEach(function (n) { data[n] = form.elements[n].value.trim(); });
    sendWhatsApp(['*New appointment request – Vadivam Clinic*', 'Name: ' + data.name, 'Mobile: ' + data.phone, 'Speciality: ' + data.speciality, 'Doctor: ' + data.doctor, 'Preferred date: ' + data.date, 'Preferred time: ' + data.time, 'First visit: ' + data.first, 'Reason: ' + (data.reason || '-')]);
    msg.textContent = 'Thank you, ' + data.name + '. WhatsApp is opening with your request. Please press Send there so our team can confirm your slot.';
    form.reset(); if (window.gtag) gtag('event', 'booking_submitted');
  });
})();