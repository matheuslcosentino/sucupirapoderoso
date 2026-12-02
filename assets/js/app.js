/* ==========================================================================
   SUCUPIRA PODEROSO NATURAL — app
   ========================================================================== */
(function () {
  'use strict';
  var C = window.SITE_CONFIG;
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches && !root.classList.contains('force-motion');
  var motion = hasGSAP && root.classList.contains('motion-ok') && !reduce;

  /* ---------- links ---------- */
  var wa = function (msg) { return 'https://wa.me/' + C.contact.whatsapp.number + '?text=' + encodeURIComponent(msg); };
  var checkout = (C.checkout.url || '').trim();
  $$('[data-buy]').forEach(function (a) {
    if (checkout) { a.href = checkout; a.removeAttribute('target'); }
    else { a.href = wa(C.messages.buyFallback); a.target = '_blank'; a.rel = 'noopener'; }
  });
  $$('[data-buy-label]').forEach(function (el) { if (!el.closest('.buybar')) el.textContent = C.checkout.label; });
  $$('[data-wa-support]').forEach(function (a) { a.href = wa(C.messages.support); });
  $$('[data-wa-display]').forEach(function (el) { el.textContent = C.contact.whatsapp.display; });
  $$('[data-instagram]').forEach(function (a) { a.href = C.contact.instagram.url; if (!a.textContent.trim()) a.textContent = 'Instagram ' + C.contact.instagram.handle; });

  /* ---------- dados do produto ---------- */
  var P = C.product;
  var list = function (arr) { return arr.length > 1 ? arr.slice(0, -1).join(', ') + ' e ' + arr[arr.length - 1] : arr[0]; };
  $$('[data-capsules]').forEach(function (el) { el.textContent = P.capsules; });
  $$('[data-mg]').forEach(function (el) { el.textContent = P.mg; });
  $$('[data-product-name]').forEach(function (el) { el.textContent = C.business.product; });
  $$('[data-ingredients]').forEach(function (el) { el.textContent = list(P.ingredients).toLowerCase().replace(/^./, function (c) { return c.toUpperCase(); }); });
  var dose = $('[data-dose-text]');
  if (dose) dose.textContent = 'A orientação da marca é ' + P.dose + '. Cada frasco tem ' + P.capsules + ' cápsulas, o suficiente para ' + P.days + ' dias.';
  var payShort = $('[data-pay-short]');
  if (payShort) payShort.textContent = list(C.payment) + '.';
  var ship = $('[data-ship-text]');
  if (ship) ship.textContent = C.shipping;
  var note = $('[data-business-note]');
  if (note) note.textContent = C.business.note + ' da ' + C.business.product + '. Vendas online para todo o Brasil.';
  var year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  var facts = $('[data-render="facts"]');
  if (facts) facts.innerHTML = [
    [P.capsules, 'cápsulas por frasco'],
    [P.mg + ' mg', 'em cada cápsula'],
    ['1', 'cápsula ao dia, de preferência antes de dormir'],
    [P.ingredients.length, 'ingredientes: ' + list(P.ingredients).toLowerCase()],
  ].map(function (f) { return '<li data-anim><b>' + esc(f[0]) + '</b><span>' + esc(f[1]) + '</span></li>'; }).join('');

  var pay = $('[data-render="payment"]');
  if (pay) pay.innerHTML = C.payment.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '<li>Correios para todo o Brasil</li>';

  /* ---------- benefícios ---------- */
  var ben = $('[data-render="benefits"]');
  if (ben) ben.innerHTML = (C.benefits || []).map(function (b) {
    return '<li data-anim><span class="benefits__icon"><svg aria-hidden="true"><use href="#i-' + esc(b.icon) + '"/></svg></span><h3>' + esc(b.title) + '</h3><p>' + esc(b.text) + '</p></li>';
  }).join('');

  /* ---------- feedbacks ---------- */
  var F = C.feedbacks, fSec = $('[data-feedbacks]'), feed = $('[data-render="feedbacks"]');
  if (fSec) {
    if (!F || !F.enabled || !F.items.length) fSec.remove();
    else feed.innerHTML = F.items.map(function (f) {
      var pic = f.photo ? '<picture class="fb__photo"><source srcset="' + esc(f.photo) + '.webp" type="image/webp"><img src="' + esc(f.photo) + '.jpg" alt="' + esc(f.alt || '') + '" loading="lazy" decoding="async"></picture>' : '';
      return '<figure class="fb' + (f.photo ? ' fb--photo' : '') + '" data-anim>' + pic +
        '<blockquote class="fb__bubble"><p>' + esc(f.text) + '</p></blockquote>' +
        '<figcaption><span class="fb__avatar" aria-hidden="true">' + esc(f.name.charAt(0)) + '</span><span><b>' + esc(f.name) + '</b>' + esc(f.city) + '</span><span class="fb__check" aria-label="Pedido entregue">✓✓</span></figcaption></figure>';
    }).join('');
  }

  /* ---------- FAQ + JSON-LD ---------- */
  var tokens = {
    '{pagamentos}': list(C.payment),
    '{envio}': C.shipping,
    '{capsulas}': P.capsules,
    '{mg}': P.mg,
    '{dias}': P.days,
    '{dose}': P.dose,
    '{whatsapp}': C.contact.whatsapp.display,
  };
  var fill = function (s) { return s.replace(/\{[a-z]+\}/g, function (t) { return t in tokens ? tokens[t] : t; }); };
  var faq = $('[data-render="faq"]');
  if (faq) {
    var items = C.faq.map(function (f) { return { q: f.q, a: fill(f.a) }; });
    faq.innerHTML = items.map(function (f, i) { return '<details data-anim' + (i === 0 ? ' open' : '') + '><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map(function (f) { return { '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }; }) });
    document.head.appendChild(ld);
  }

  /* ---------- promoção com contagem ---------- */
  var promo = $('[data-promo]'), PR = C.promo;
  if (promo && PR && PR.enabled) {
    var start = new Date(PR.start).getTime(), end = new Date(PR.end).getTime();
    var count = $('[data-promo-count]');
    var tick = function () {
      var now = Date.now();
      if (now < start || now > end) { promo.hidden = true; return false; }
      promo.hidden = false;
      var s = Math.floor((end - now) / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60;
      var pad = function (n) { return n < 10 ? '0' + n : n; };
      count.textContent = 'Termina em ' + (d ? d + 'd ' : '') + pad(h) + 'h ' + pad(m) + 'm ' + pad(sec) + 's';
      return true;
    };
    $('[data-promo-tag]').textContent = PR.tag;
    $('[data-promo-text]').textContent = PR.text + ' Válido ' + PR.endLabel + '.';
    if (tick()) var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000);
  }

  /* ---------- nav e barra de compra ---------- */
  var nav = $('[data-nav]'), bar = $('[data-buybar]');
  // a barra some quando outro botão de compra grande já está na tela
  var otherBuys = $$('.hero__ctas, .buybox, .final__inner');
  var onScroll = function () {
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
    if (bar) {
      var vh = window.innerHeight;
      var visible = otherBuys.some(function (el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < vh; });
      bar.classList.toggle('is-on', !visible && window.scrollY > 200);
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- animações ---------- */
  if (!motion) { root.classList.remove('motion-ok'); return; }
  root.classList.add('motion-ready');
  gsap.registerPlugin(ScrollTrigger);

  if (window.Lenis) {
    var lenis = new Lenis({ lerp: .11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (id.length < 2) return;
        var el = $(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -parseInt(getComputedStyle(root).getPropertyValue('--nav-h'), 10) - 8 });
      });
    });
  }

  // entrada do hero
  var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.to('.hero__title .line > span', { y: 0, duration: 1.2, stagger: .11 })
    .to('[data-hero]:not(.hero__title)', { opacity: 1, y: 0, duration: 1, stagger: .08 }, '-=.9')
    .to('[data-hero-visual]', { opacity: 1, scale: 1, duration: 1.4 }, '-=1.2')
    .from('.badge-round', { scale: 0, rotate: -60, duration: 1, ease: 'back.out(1.6)' }, '-=.9')
    .from('.badge-pill', { x: 40, opacity: 0, duration: .9 }, '-=.7')
    .from('.seed', { opacity: 0, scale: .4, duration: 1.2, stagger: .07, ease: 'back.out(1.8)' }, '-=1.1');

  // sementes flutuando + parallax
  $$('.seed').forEach(function (s, i) {
    gsap.to(s, { y: '+=' + (10 + i * 3), rotation: '+=' + (i % 2 ? 8 : -8), duration: 2.6 + i * .4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to(s, { yPercent: -60 - i * 35, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  });
  gsap.to('.arch img', { yPercent: 8, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // revelações
  ScrollTrigger.batch('[data-anim]', {
    start: 'top 88%',
    once: true,
    onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 1, stagger: .09, ease: 'expo.out', overwrite: true }); },
  });

  // número dos passos
  gsap.from('.steps__n', { scale: .3, opacity: 0, duration: .8, stagger: .12, ease: 'back.out(2)', scrollTrigger: { trigger: '.steps', start: 'top 80%' } });

  // semente do CTA final gira com a rolagem
  gsap.to('.final__seed', { rotation: 40, y: -40, ease: 'none', scrollTrigger: { trigger: '.final', start: 'top bottom', end: 'bottom top', scrub: true } });
})();
