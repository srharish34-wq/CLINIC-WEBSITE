/* Health Blog: header, featured post, filters, search, load more, article reader */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); };

  // Set to true only after each article has been reviewed by the named doctor.
  var SHOW_REVIEWER = false;
  var PER_PAGE = 6;
  var CATS = ['All', 'General Health', 'Diabetes', 'Children', 'Women', 'Dental', 'Skin', 'Plastic Surgery', 'Bones & Joints', 'Seasonal'];
  var DR = { ds: 'Dr. D. Sundaramurthy, MBBS, DCH', tr: 'Prof. Dr. T. Ranjani, MDS', sn: 'Dr S Narayanamurthy' };

  // id, category, title, excerpt, date, minutes, reviewer, intro, [points heading, points], closing
  var POSTS = [
    ['child-vaccination','Children','Is your child\'s vaccination up to date?','A simple guide to the IAP schedule and when to ask your doctor.','2026-11-28',4,'ds',
      'Vaccines protect children from serious infections, and the schedule is planned around when a child is most at risk. In India, many families follow the schedule recommended by the Indian Academy of Pediatrics (IAP).',
      ['Keep the vaccination card safe and bring it to every visit','Note the date of every dose, including boosters','Do not restart the series if a dose is late; ask your doctor how to catch up','Ask about optional vaccines at each check-up'],
      'If you are unsure whether your child is up to date, a quick review of the card at the clinic is enough to find out.'],
    ['dental-checkup','Dental','How often should you get a dental check-up?','Why six-monthly visits help prevent bigger problems.','2026-11-24',3,'tr',
      'Most adults and children benefit from a dental check-up and cleaning about every six months. Small cavities and early gum disease usually cause no pain, so they are easy to miss at home.',
      ['Brush twice a day with a fluoride toothpaste','Clean between teeth daily','Limit sugary snacks and drinks between meals','Visit sooner if gums bleed or a tooth is sensitive'],
      'Your dentist may suggest a different interval if you have gum disease, braces or a higher risk of cavities.'],
    ['scar-care','Plastic Surgery','Caring for a scar: what helps and what doesn\'t','Practical steps for healing wounds and looking after scars.','2026-11-20',4,'sn',
      'Every wound that goes deeper than the top layer of skin leaves a scar. How it looks depends on the wound, the part of the body, your skin and how the wound is cared for in the first weeks.',
      ['Keep a healing wound clean, and follow your doctor\'s advice on dressings','Protect new scars from the sun with clothing or sunscreen','Gentle massage may help once the wound has fully closed, if your doctor agrees','Do not pick scabs or apply home remedies to an open wound'],
      'See a doctor if a scar becomes thick, raised, painful or tight, or if a wound has not healed in two weeks.'],
    ['hba1c','Diabetes','Understanding your HbA1c report','What the number means and how it guides your treatment.','2026-11-16',4,'ds',
      'HbA1c shows your average blood sugar over roughly the last three months. It is a useful check alongside your daily readings, because it is not affected by a single meal.',
      ['Your doctor will set a target that suits your age and health','Most people with diabetes check HbA1c about every three months','A high value does not always mean medicine must change; diet, activity and missed doses are reviewed first','Bring your sugar readings to each visit'],
      'Never stop or change diabetes medicines without speaking to your doctor.'],
    ['child-fever','Seasonal','Fever in children: when to worry','Warning signs that need a doctor\'s visit.','2026-11-12',4,'ds',
      'Fever is the body\'s response to infection, and most fevers in children settle with rest, fluids and the right dose of a doctor-advised fever medicine.',
      ['Fever with unusual sleepiness, or a child who is hard to wake','Poor feeding, repeated vomiting or very few wet nappies','Fast or difficult breathing','A fever in a baby under three months','Fever that lasts more than three days','A rash that does not fade, or a stiff neck'],
      'Do not give medicine doses from memory. Ask your doctor for the right dose for your child\'s weight.'],
    ['implants','Dental','Dental implants: what to expect','From consultation to final crown, explained simply.','2026-11-08',5,'tr',
      'A dental implant replaces the root of a missing tooth with a small post placed in the jawbone, which later holds a crown. It is one option among several, including bridges and dentures.',
      ['An examination and, where needed, an X-ray to check your gums and bone','Healthy gums are important, so gum disease is treated first','The process happens in stages and takes a few months in total','Good cleaning habits and regular check-ups protect the implant'],
      'Your dentist will explain whether implants are suitable for you and what the alternatives are.'],
    ['health-checkup','General Health','Routine health check-ups: what to ask your doctor','Why a yearly review matters, even when you feel well.','2026-11-04',4,'ds',
      'Many conditions, such as high blood pressure, diabetes and high cholesterol, cause no symptoms early on. A regular check-up helps find them when they are easier to manage.',
      ['Blood pressure and weight','Blood sugar and cholesterol, based on your age and risk','Vaccinations that adults may need','Questions about sleep, stress, diet and activity'],
      'The right tests depend on your age, family history and health. Your doctor will advise only what is useful for you.'],
    ['pcos','Women','PCOS: signs, tests and everyday management','What polycystic ovary syndrome is and when to get checked.','2026-11-01',5,'ds',
      'PCOS is a common hormonal condition. It can cause irregular periods, acne, extra facial or body hair and difficulty conceiving, though not everyone has all of these.',
      ['Periods that are irregular or absent for several months','Persistent acne or increased hair growth','Weight gain, especially around the waist','Difficulty getting pregnant'],
      'Diagnosis involves a clinical review and sometimes blood tests or a scan. Regular activity, balanced meals and a healthy weight can help symptoms, and your doctor can advise on treatment.'],
    ['acne','Skin','Acne: myths and what actually helps','Clearing up common beliefs about pimples and treatment.','2026-10-28',4,'ds',
      'Acne is not caused by dirty skin, and scrubbing harder does not clear it. It is linked to hormones, oil production and blocked pores, and it often runs in families.',
      ['Wash your face gently twice a day','Do not squeeze pimples; it can cause marks and scars','Use oil-free moisturisers and sunscreen','Avoid mixing many products at once'],
      'See a doctor if acne is painful, leaves marks, or does not improve after a few weeks of gentle care. Early treatment helps prevent scarring.'],
    ['back-pain','Bones & Joints','Back pain at a desk: simple habits that help','Small changes to posture and movement.','2026-10-24',3,'ds',
      'Long hours of sitting are a common cause of aching backs and necks. Most desk-related back pain improves with better posture and regular movement.',
      ['Stand up and walk for a few minutes every 30 to 45 minutes','Keep your feet flat and your screen at eye level','Support your lower back with a small cushion or a chair that fits you','Build gentle strengthening and stretching into the week'],
      'See a doctor if pain spreads down a leg, comes with numbness or weakness, follows an injury, or does not settle in a couple of weeks.'],
    ['monsoon','Seasonal','Staying well in the monsoon','Practical steps against fever, stomach infections and mosquito-borne illness.','2026-10-20',4,'ds',
      'The rainy season brings more infections that spread through water, food and mosquitoes. A few habits at home lower the risk considerably.',
      ['Drink boiled or properly filtered water and eat freshly cooked food','Wash hands with soap before meals and after using the toilet','Do not let water collect in pots, coolers or old tyres, where mosquitoes breed','Use mosquito nets or repellents, especially for children'],
      'See a doctor if fever lasts more than three days, or comes with severe body pain, rash, vomiting or unusual drowsiness.'],
    ['diabetic-foot','Diabetes','Foot care for people with diabetes','Daily checks that protect against serious problems.','2026-10-14',3,'ds',
      'Diabetes can reduce feeling in the feet and slow healing, so small cuts can go unnoticed and become serious. A two-minute daily check makes a real difference.',
      ['Look at both feet every day, including between the toes','Wash and dry your feet gently, then moisturise but not between the toes','Wear well-fitting footwear and avoid walking barefoot','Cut nails straight across and never treat corns or calluses yourself'],
      'See a doctor promptly for any cut, blister, colour change or wound that is slow to heal.'],
    ['blood-pressure','General Health','High blood pressure: the silent condition','Why checking your reading matters, even without symptoms.','2026-10-08',4,'ds',
      'High blood pressure usually causes no symptoms, yet over the years it strains the heart, brain, kidneys and eyes. Many people only find out at a routine check.',
      ['Have your blood pressure checked at least once a year as an adult','Reduce salt, stay active and keep a healthy weight','Take medicines exactly as prescribed, even when you feel well','Limit alcohol and avoid tobacco'],
      'If you already have a diagnosis, home readings noted in a diary help your doctor adjust treatment.'],
    ['hand-injury','Plastic Surgery','Hand injuries: why early care matters','First aid and when to seek a specialist.','2026-10-02',4,'sn',
      'Our hands do fine, detailed work, so even a small injury can affect daily life. Early, correct care helps protect movement and feeling.',
      ['Apply firm pressure with a clean cloth to stop bleeding','Raise the hand above heart level','Remove rings before swelling starts','Do not use ice directly on skin, and do not delay seeking care for deep cuts'],
      'Seek urgent medical care for deep cuts, loss of feeling, a finger that cannot move, or a partly cut-off part. For heavy bleeding, call 108.']
  ].map(function (p) { return { id: p[0], cat: p[1], title: p[2], ex: p[3], date: p[4], min: p[5], dr: p[6], intro: p[7], pts: p[8], end: p[9] }; });

  var state = { cat: 'All', q: '', shown: PER_PAGE };
  var fmt = function (d) { return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  var thumb = function (p) { return '<div class="th"><img src="images/' + p.id + '.jpg" alt="" loading="lazy" onerror="this.remove()"><span>' + esc(p.cat) + '</span></div>'; };
  var meta = function (p) { return '<div class="meta"><span class="tag">' + esc(p.cat) + '</span><span>' + fmt(p.date) + '</span><span>' + p.min + ' min read</span></div>'; };

  function matches() {
    var q = state.q.trim().toLowerCase();
    return POSTS.filter(function (p) {
      return (state.cat === 'All' || p.cat === state.cat) && (!q || (p.title + ' ' + p.ex + ' ' + p.cat).toLowerCase().indexOf(q) > -1);
    });
  }

  function render() {
    var list = matches(), showFeat = state.cat === 'All' && !state.q.trim();
    var f = $('#featured');
    if (showFeat) {
      var p = POSTS[0];
      f.innerHTML = '<article class="feat rv in" data-id="' + p.id + '" tabindex="0">' + thumb(p) + '<div class="feat-b"><span class="badge">Featured</span>' + meta(p) + '<h2>' + esc(p.title) + '</h2><p>' + esc(p.ex) + '</p><span class="link" style="align-self:flex-start">Read article →</span></div></article>';
      list = list.filter(function (x) { return x !== p; });
    } else f.innerHTML = '';
    var vis = list.slice(0, state.shown);
    $('#grid').innerHTML = vis.map(function (p, i) {
      return '<article class="pc" data-id="' + p.id + '" tabindex="0" style="animation-delay:' + (i % PER_PAGE) * 0.06 + 's">' + thumb(p) + '<div class="pc-b">' + meta(p) + '<h3>' + esc(p.title) + '</h3><p>' + esc(p.ex) + '</p><button class="link" tabindex="-1">Read article →</button></div></article>';
    }).join('');
    $('#empty').hidden = list.length > 0;
    $('#more').hidden = list.length <= state.shown;
    var total = list.length + (showFeat ? 1 : 0);
    $('#count').textContent = total + (total === 1 ? ' article' : ' articles') + (state.cat !== 'All' ? ' in ' + state.cat : '');
  }

  // category chips
  $('#cats').innerHTML = CATS.map(function (c, i) { return '<button role="tab" aria-selected="' + (i === 0) + '" class="' + (i === 0 ? 'on' : '') + '">' + esc(c) + '</button>'; }).join('');
  $('#cats').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    state.cat = b.textContent; state.shown = PER_PAGE; render();
  });
  var timer;
  $('#q').addEventListener('input', function () { var v = this.value; clearTimeout(timer); timer = setTimeout(function () { state.q = v; state.shown = PER_PAGE; render(); }, 200); });
  $('#more').addEventListener('click', function () { state.shown += PER_PAGE; render(); });

  // article reader
  var md = $('#md'), mdC = $('#mdC'), lastFocus = null;
  function open(id, push) {
    var p = POSTS.filter(function (x) { return x.id === id; })[0]; if (!p) return;
    lastFocus = document.activeElement;
    mdC.innerHTML = meta(p) + '<h2 id="mdT">' + esc(p.title) + '</h2>' +
      (SHOW_REVIEWER ? '<p class="meta">Reviewed by ' + esc(DR[p.dr]) + '</p>' : '') +
      '<p>' + esc(p.intro) + '</p><h3>Key points</h3><ul>' + p.pts.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p>' + esc(p.end) + '</p>' +
      '<p class="disc">This article is general information and does not replace medical advice. For emergencies, call 108 or go to the nearest hospital.</p>' +
      '<div class="btn-row"><a class="btn btn-gold" href="index.html#book">Book Appointment</a><a class="btn btn-navy" href="tel:+919092099779" data-track="call_click">Call the clinic</a></div>';
    md.hidden = false; md.scrollTop = 0; document.body.style.overflow = 'hidden';
    $('#mdX').focus();
    if (push !== false) history.replaceState(null, '', '#' + id);
  }
  function close() { md.hidden = true; document.body.style.overflow = ''; history.replaceState(null, '', location.pathname + location.search); if (lastFocus) lastFocus.focus(); }
  $('#mdX').addEventListener('click', close);
  md.addEventListener('click', function (e) { if (e.target === md) close(); });
  function card(e) { var c = e.target.closest('[data-id]'); if (c) open(c.dataset.id); }
  ['#grid', '#featured'].forEach(function (s) {
    $(s).addEventListener('click', card);
    $(s).addEventListener('keydown', function (e) { if (e.key === 'Enter') card(e); });
  });
  addEventListener('hashchange', function () { var id = location.hash.slice(1); if (id) open(id, false); });

  render();
  if (location.hash.length > 1) open(location.hash.slice(1), false);

  /* ---------- header and page behaviour ---------- */
  var closeDD = function () { $$('.dd').forEach(function (x) { x.classList.remove('open'); }); };
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-track]'); if (t && window.gtag) gtag('event', t.getAttribute('data-track'));
    if (!e.target.closest('.dd')) closeDD();
    if (e.target.closest('.nav a')) $('#nav').classList.remove('open');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeDD(); if (!md.hidden) close(); } });
  var header = $('#header'), sc = function () { header.classList.toggle('shrink', scrollY > 60); };
  addEventListener('scroll', sc, { passive: true }); sc();
  $('#burger').addEventListener('click', function () { var o = $('#nav').classList.toggle('open'); this.setAttribute('aria-expanded', o); });
  $$('.dd-btn').forEach(function (b) { b.addEventListener('click', function (e) { e.stopPropagation(); var d = b.parentElement, o = !d.classList.contains('open'); closeDD(); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }); });
  $$('.lang').forEach(function (b) { b.addEventListener('click', function () { $$('.lang').forEach(function (x) { x.classList.toggle('is-on', x === b); }); document.body.classList.toggle('ta', b.dataset.lang === 'ta'); document.documentElement.lang = b.dataset.lang; }); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { threshold: .15 });
  $$('.rv').forEach(function (el) { io.observe(el); });
})();