/* =========================================================
   DENTORA — interactions
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     1. PLACEHOLDER MEDIA
     Self-contained SVG data-URIs so the page works offline.
     Swap any of these for real <img>/<video> assets later.
     --------------------------------------------------------- */
  /* Real photo assignments per placeholder key.
     Sources: Unsplash CDN + randomuser.me — both verified 200 at wiring time. */
  const IMG = {
    hero:    'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=1800&q=80&auto=format&fit=crop',
    clinic1: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&q=80&auto=format&fit=crop',
    man1:    'https://randomuser.me/api/portraits/men/32.jpg',
    woman1:  'https://randomuser.me/api/portraits/women/44.jpg',
    chair1:  'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=1200&q=80&auto=format&fit=crop',
    doctor:  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=900&q=80&auto=format&fit=crop',
    woman2:  'https://randomuser.me/api/portraits/women/72.jpg',
    room:    'https://images.unsplash.com/photo-1616391182219-e080b4d1043a?w=1400&q=80&auto=format&fit=crop',
    model:   'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?w=700&q=80&auto=format&fit=crop',
    patient: 'https://images.unsplash.com/photo-1552693673-1bf958298935?w=900&q=80&auto=format&fit=crop',
    room2:   'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80&auto=format&fit=crop',
    man2:    'https://randomuser.me/api/portraits/men/45.jpg',
    woman3:  'https://randomuser.me/api/portraits/women/26.jpg',
    post1:   'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80&auto=format&fit=crop',
    post2:   'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=800&q=80&auto=format&fit=crop',
    post3:   'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80&auto=format&fit=crop',
    a1:      'https://randomuser.me/api/portraits/women/68.jpg',
    a2:      'https://randomuser.me/api/portraits/men/76.jpg',
    a3:      'https://randomuser.me/api/portraits/women/44.jpg',
    a4:      'https://randomuser.me/api/portraits/women/26.jpg',
    a5:      'https://randomuser.me/api/portraits/women/44.jpg',
    a6:      'https://randomuser.me/api/portraits/men/32.jpg'
  };

  const PH = {
    hero:    { a:'#1D4148', b:'#3E6A6E', c:'#8FA7A4', kind:'scene',   label:'' },
    clinic1: { a:'#2D5C74', b:'#5E93A8', c:'#BFD8E0', kind:'scene',   label:'' },
    man1:    { a:'#C9B8B2', b:'#8E7A72', c:'#EDE3DD', kind:'person',  label:'' },
    woman1:  { a:'#D3C2B4', b:'#957C68', c:'#F2E8DD', kind:'person',  label:'' },
    chair1:  { a:'#9EC2C6', b:'#5C8A93', c:'#DCEBEC', kind:'scene',   label:'' },
    doctor:  { a:'#C3D8EF', b:'#93B5D8', c:'#F2F6FB', kind:'doctor',  label:'' },
    woman2:  { a:'#BFD4C6', b:'#7FA089', c:'#EAF1EA', kind:'person',  label:'' },
    room:    { a:'#DDE9E6', b:'#A9BEBD', c:'#F4F8F7', kind:'room',    label:'' },
    model:   { a:'#CFD9D6', b:'#7E8C8A', c:'#EFF3F2', kind:'scene',   label:'' },
    patient: { a:'#9FC2DF', b:'#5E86AA', c:'#E4EFF7', kind:'scene',   label:'' },
    room2:   { a:'#D6E4E8', b:'#93AEB6', c:'#F1F6F7', kind:'room',    label:'' },
    man2:    { a:'#E4DED4', b:'#B0A392', c:'#F6F2EA', kind:'person',  label:'' },
    woman3:  { a:'#CBD9DC', b:'#8FA6AE', c:'#EEF4F5', kind:'person',  label:'' },
    post1:   { a:'#B9CFE0', b:'#7096B4', c:'#E7F0F6', kind:'scene',   label:'' },
    post2:   { a:'#AFC2D4', b:'#657F9B', c:'#E2EAF2', kind:'scene',   label:'' },
    post3:   { a:'#8FB6D8', b:'#4E7CA8', c:'#DCE9F4', kind:'scene',   label:'' },
    a1:{a:'#D6C4B8',b:'#9A8271',c:'#F0E7DE',kind:'person'},
    a2:{a:'#C6D2DC',b:'#8496A6',c:'#E9EEF3',kind:'person'},
    a3:{a:'#DCC9C6',b:'#A88E8A',c:'#F3EAE8',kind:'person'},
    a4:{a:'#D9C7BC',b:'#A08774',c:'#F1E9E2',kind:'person'},
    a5:{a:'#C3CFD9',b:'#7E90A0',c:'#E7ECF1',kind:'person'},
    a6:{a:'#DBC8C2',b:'#A78C84',c:'#F2E9E6',kind:'person'}
  };

  function svgURI(cfg, w, h) {
    const id = 'g' + Math.random().toString(36).slice(2, 8);
    const id2 = 'v' + Math.random().toString(36).slice(2, 8);
    const n = Math.min(w, h);
    let art = '';

    if (cfg.kind === 'person' || cfg.kind === 'doctor') {
      const cy = h * 0.38, r = n * 0.19;
      art =
        `<path d="M${w / 2 - r * 2.4} ${h + r * .35} a${r * 2.4} ${r * 2.2} 0 0 1 ${r * 4.8} 0z" fill="${cfg.b}" opacity=".7"/>` +
        `<ellipse cx="${w / 2}" cy="${cy}" rx="${r * .84}" ry="${r}" fill="${cfg.b}" opacity=".62"/>` +
        `<path d="M${w / 2 - r * .84} ${cy - r * .22} a${r * .84} ${r * .95} 0 0 1 ${r * 1.68} 0 q${-r * .3} ${-r * .45} ${-r * .84} ${-r * .45} q${-r * .54} 0 ${-r * .84} ${r * .45}z" fill="${cfg.b}" opacity=".45"/>`;
      if (cfg.kind === 'doctor') {
        const cx = w / 2;
        art =
          `<ellipse cx="${cx}" cy="${cy}" rx="${r * .84}" ry="${r}" fill="#C9A896"/>` +
          `<path d="M${cx - r * .86} ${cy - r * .18} a${r * .86} ${r} 0 0 1 ${r * 1.72} 0 q${-r * .34} ${-r * .52} ${-r * .86} ${-r * .52} q${-r * .52} 0 ${-r * .86} ${r * .52}z" fill="#3B2F2A"/>` +
          `<path d="M${cx - r * 2.5} ${h + r * .4} a${r * 2.5} ${r * 2.3} 0 0 1 ${r * 5} 0z" fill="#FAFCFE"/>` +
          `<path d="M${cx - r * .62} ${cy + r * .92} q${r * .62} ${r * .8} ${r * 1.24} 0 l${r * .5} ${r * .55} q${-r * 1.36} ${r * .9} ${-r * 2.24} 0z" fill="#E8EEF4"/>` +
          `<path d="M${cx - r * .30} ${cy + r * 1.10} v${r * 1.25} a${r * .46} ${r * .46} 0 0 0 ${r * .92} 0 v${-r * 1.05}" stroke="#8FA5B8" stroke-width="${r * .1}" fill="none" stroke-linecap="round"/>` +
          `<circle cx="${cx + r * .62}" cy="${cy + r * 2.42}" r="${r * .2}" fill="#8FA5B8"/>`;
      }
    } else if (cfg.kind === 'room') {
      art =
        `<rect x="0" y="0" width="${w}" height="${h * .58}" fill="#F7FAFA"/>` +
        `<g opacity=".55" fill="${cfg.b}">` +
        Array.from({ length: 10 }, (_, i) => `<rect x="${w * (.03 + i * .098)}" y="0" width="${w * .042}" height="${h * .56}" rx="2"/>`).join('') +
        `</g>` +
        `<rect x="0" y="${h * .56}" width="${w}" height="${h * .44}" fill="${cfg.a}"/>` +
        `<rect x="${w * .04}" y="${h * .40}" width="${w * .40}" height="${h * .30}" rx="${n * .07}" fill="#3B4147" opacity=".82"/>` +
        `<rect x="${w * .10}" y="${h * .62}" width="${w * .62}" height="${h * .26}" rx="${n * .09}" fill="#4A5157" opacity=".85"/>` +
        `<rect x="${w * .56}" y="${h * .42}" width="${w * .40}" height="${h * .26}" rx="${n * .05}" fill="#D3DEDE"/>` +
        `<rect x="${w * .62}" y="${h * .03}" width="${w * .06}" height="${h * .26}" rx="${n * .025}" fill="#C7D3D3"/>` +
        `<rect x="${w * .50}" y="${h * .27}" width="${w * .30}" height="${w * .045}" rx="${n * .02}" fill="#C7D3D3"/>` +
        `<circle cx="${w * .50}" cy="${h * .30}" r="${n * .055}" fill="#5B6469"/>` +
        `<g stroke="#B9C6C6" stroke-width="${n * .012}" opacity=".9">` +
        Array.from({ length: 5 }, (_, i) => `<path d="M${w * (.60 + i * .045)} ${h * .68} v${h * .16}"/>`).join('') +
        `</g>`;
    } else {
      art =
        `<circle cx="${w * .70}" cy="${h * .40}" r="${n * .42}" fill="${cfg.c}" opacity=".45"/>` +
        `<circle cx="${w * .74}" cy="${h * .34}" r="${n * .20}" fill="#FFFFFF" opacity=".22"/>` +
        `<circle cx="${w * .18}" cy="${h * .76}" r="${n * .40}" fill="${cfg.b}" opacity=".45"/>` +
        `<path d="M0 ${h * .80} Q ${w * .32} ${h * .56} ${w * .68} ${h * .74} T ${w} ${h * .66} L${w} ${h} L0 ${h}z" fill="${cfg.b}" opacity=".42"/>` +
        `<path d="M0 ${h * .92} Q ${w * .45} ${h * .70} ${w} ${h * .88} L${w} ${h} L0 ${h}z" fill="${cfg.a}" opacity=".35"/>`;
    }

    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">` +
      `<stop offset="0" stop-color="${cfg.a}"/><stop offset="1" stop-color="${cfg.b}"/>` +
      `</linearGradient>` +
      `<radialGradient id="${id2}" cx="50%" cy="42%" r="78%">` +
      `<stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".26"/>` +
      `</radialGradient></defs>` +
      `<rect width="${w}" height="${h}" fill="url(#${id})"/>${art}` +
      `<rect width="${w}" height="${h}" fill="url(#${id2})"/></svg>`;

    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }

  function paintPh(el) {
    const key = el.dataset.ph;
    const cfg = PH[key];
    const url = IMG[key];
    const r = el.getBoundingClientRect();
    const w = Math.max(60, Math.round(r.width) || 400);
    const h = Math.max(60, Math.round(r.height) || 300);
    const fallback = cfg ? svgURI(cfg, w, h) : '';
    if (fallback) el.style.backgroundImage = fallback;
    if (!url) return;
    const img = new Image();
    img.onload = function () {
      el.style.backgroundImage = 'url("' + url + '")';
      el.dataset.imgLoaded = '1';
    };
    img.src = url;
  }

  document.querySelectorAll('[data-ph]').forEach(paintPh);

  /* ---------------------------------------------------------
     2. RULER MARQUEE
     --------------------------------------------------------- */
  (function ruler() {
    const track = document.getElementById('rulerTrack');
    if (!track) return;
    // 4-step patient journey with time promises — mirrors §2.3 of docs/content-strategy.md
    const steps = ['Free 15-min Consultation', 'Written Treatment Plan', 'Painless Same-day Procedures', 'Free 6-month Follow-up'];
    let html = '';
    for (let pass = 0; pass < 2; pass++) {            // duplicated for seamless loop
      for (let i = 0; i < steps.length * 2; i++) {
        html += '<span class="rl-ticks"></span><span class="rl-label">' + steps[i % steps.length] + '</span>';
      }
    }
    track.innerHTML = html;
  })();

  /* ---------------------------------------------------------
     3. APPOINTMENT PROGRESS BARS (60%)
     --------------------------------------------------------- */
  (function bars() {
    const host = document.getElementById('scBars');
    if (!host) return;
    const total = 30, filled = Math.round(total * 0.6);
    for (let i = 0; i < total; i++) {
      const b = document.createElement('i');
      if (i < filled) { b.dataset.fill = '1'; }
      host.appendChild(b);
    }
    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        host.querySelectorAll('[data-fill]').forEach(function (b, i) {
          setTimeout(function () { b.classList.add('on'); }, i * 26);
        });
        io.disconnect();
      });
    }, { threshold: .4 });
    io.observe(host);
  })();

  /* ---------------------------------------------------------
     4. SCROLL REVEAL ([data-anim="rise"])
     --------------------------------------------------------- */
  (function rise() {
    const els = document.querySelectorAll('[data-anim="rise"]:not(.hero-sub):not(.hero-cta):not(.glass-card)');
    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        const sibs = Array.prototype.slice.call(e.target.parentElement.children)
          .filter(function (n) { return n.matches('[data-anim="rise"]'); });
        const i = Math.max(0, sibs.indexOf(e.target));
        e.target.style.transitionDelay = Math.min(i * 70, 420) + 'ms';
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  })();

  /* ---------------------------------------------------------
     5. WORD-BY-WORD SCROLL-LINKED TEXT REVEAL
     (About headline + Testimonial quote)
     --------------------------------------------------------- */
  const revealBlocks = [];
  document.querySelectorAll('[data-reveal]').forEach(function (el) {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map(function (w) { return '<span class="w">' + w + '</span>'; })
      .join(' ');
    revealBlocks.push({ el: el, words: el.querySelectorAll('.w') });
  });

  function paintReveals() {
    const vh = window.innerHeight;
    revealBlocks.forEach(function (b) {
      const r = b.el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      // progress: starts when block top hits 82% of viewport, ends at 34%
      const start = vh * 0.86;
      const end = vh * 0.32;
      let p = (start - r.top) / (start - end);
      p = Math.max(0, Math.min(1, p));
      const lit = Math.round(p * b.words.length);
      b.words.forEach(function (w, i) { w.classList.toggle('on', i < lit); });
    });
  }

  /* ---------------------------------------------------------
     6. "WHY CHOOSE" CAROUSEL
     --------------------------------------------------------- */
  (function whyCarousel() {
    const rail = document.getElementById('whyRail');
    const track = document.getElementById('whyTrack');
    const prev = document.getElementById('whyPrev');
    const next = document.getElementById('whyNext');
    if (!rail || !track) return;

    const GAP = 16;
    // Duplicate the original card set once so scrolling past the end shows more
    // cards instead of empty rail. When we cross the boundary we invisibly reset.
    const originalCount = track.children.length;
    const originals = Array.prototype.slice.call(track.children);
    originals.forEach(function (c) { track.appendChild(c.cloneNode(true)); });

    let index = 0;
    let animating = false;

    function cardOffset(i) {
      const cards = track.children;
      let x = 0;
      for (let k = 0; k < i && k < cards.length; k++) x += cards[k].offsetWidth + GAP;
      return x;
    }
    function apply(withTransition) {
      track.style.transition = withTransition === false ? 'none' : '';
      track.style.transform = 'translate3d(' + (-cardOffset(index)) + 'px,0,0)';
    }
    function go(dir) {
      if (animating) return;
      animating = true;
      index += dir;
      apply(true);
      // After the transition, if we've walked into the cloned set, snap back
      // to the equivalent position in the first set with transition disabled.
      const onEnd = function () {
        track.removeEventListener('transitionend', onEnd);
        if (index >= originalCount) { index -= originalCount; apply(false); }
        else if (index < 0)          { index += originalCount; apply(false); }
        // force reflow so the next apply() re-enables the transition cleanly
        void track.offsetWidth;
        track.style.transition = '';
        animating = false;
      };
      track.addEventListener('transitionend', onEnd);
      // safety timeout in case transitionend never fires
      setTimeout(onEnd, 900);
    }
    next.addEventListener('click', function () { go(1); });
    prev.addEventListener('click', function () { go(-1); });
    window.addEventListener('resize', function () { apply(false); });
    requestAnimationFrame(function () { apply(false); });
  })();

  /* ---------------------------------------------------------
     7. TESTIMONIAL SLIDER
     --------------------------------------------------------- */
  (function testiSlider() {
    // FIXME: replace with real reviews + real photos once permission collected.
    // Each entry carries its own left face URL so the patient photo refreshes with the quote.
    const data = [
      {
        q: 'Took my seven-year-old for her first cleaning terrified she would cry. The kids’ corner and the way Dr Priya spoke to her put us both at ease. Painless start to finish — and the written treatment plan meant zero surprises at the counter.',
        n: 'Aparna R.', r: 'Kilpauk · kids’ checkup & cleaning · 2024',
        face: 'https://randomuser.me/api/portraits/women/44.jpg'
      },
      {
        q: 'Put off my root canal for two years dreading the pain. Single sitting, done in 45 minutes, and I drove myself back to work. Only clinic in Anna Nagar that gave me a written cost before starting — no upsell, no surprise add-ons.',
        n: 'Karthik S.', r: 'Nungambakkam · single-sitting root canal · 2024',
        face: 'https://randomuser.me/api/portraits/men/32.jpg'
      },
      {
        q: 'My father is 68 and nervous about dentists. Dr Priya spent 20 minutes just explaining the implant plan before she touched anything. Cashless with Star Health worked exactly as promised. Whole family shifted to Dentora after that visit.',
        n: 'Meera V.', r: 'Anna Nagar · implant consultation for parent · 2025',
        face: 'https://randomuser.me/api/portraits/women/72.jpg'
      }
    ];
    const quote = document.querySelector('.testi-quote');
    const name  = document.querySelector('.testi-name');
    const role  = document.querySelector('.testi-role');
    const faceL = document.querySelector('.testi-face');
    const prev  = document.getElementById('tPrev');
    const next  = document.getElementById('tNext');
    if (!quote || !prev) return;
    let i = 0;

    function render(dir) {
      i = (i + dir + data.length) % data.length;
      const d = data[i];
      [quote, name, role, faceL].forEach(function (el) {
        if (!el) return;
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'opacity .3s, transform .3s';
      });
      setTimeout(function () {
        quote.innerHTML = d.q.split(/\s+/).map(function (w) { return '<span class="w on">' + w + '</span>'; }).join(' ');
        name.textContent = d.n;
        role.textContent = d.r;
        if (faceL) { faceL.style.backgroundImage = 'url("' + d.face + '")'; faceL.dataset.imgLoaded = '1'; }
        // refresh the reveal registry so scroll-linking keeps working
        const b = revealBlocks.find(function (x) { return x.el === quote; });
        if (b) b.words = quote.querySelectorAll('.w');
        [quote, name, role, faceL].forEach(function (el) {
          if (!el) return;
          el.style.opacity = ''; el.style.transform = '';
        });
      }, 300);
    }
    // Seed the face with slide-0's portrait on first load so the visible photo
    // matches the visible quote.
    if (faceL) { faceL.style.backgroundImage = 'url("' + data[0].face + '")'; faceL.dataset.imgLoaded = '1'; }
    next.addEventListener('click', function () { render(1); });
    prev.addEventListener('click', function () { render(-1); });
  })();

  /* ---------------------------------------------------------
     8. HERO SLIDE COUNTER  (01 / 08)
     --------------------------------------------------------- */
  (function heroCounter() {
    const num = document.getElementById('slideNum');
    const prev = document.getElementById('prevSlide');
    const next = document.getElementById('nextSlide');
    const heroImg = document.querySelector('.hero-img');
    if (!num) return;
    const tints = [
      'hue-rotate(0deg)', 'hue-rotate(14deg) saturate(1.1)', 'hue-rotate(-12deg)',
      'saturate(.85) brightness(1.05)', 'hue-rotate(22deg)', 'contrast(1.06)',
      'hue-rotate(-22deg) saturate(1.15)', 'brightness(.95)'
    ];
    let n = 1;
    function set(d) {
      n = ((n - 1 + d + 8) % 8) + 1;
      num.textContent = String(n).padStart(2, '0');
      if (heroImg) {
        heroImg.style.transition = 'filter .7s cubic-bezier(.16,1,.3,1), opacity .35s';
        heroImg.style.opacity = '.55';
        heroImg.style.filter = tints[n - 1];
        setTimeout(function () { heroImg.style.opacity = '1'; }, 220);
      }
    }
    next.addEventListener('click', function () { set(1); });
    prev.addEventListener('click', function () { set(-1); });
  })();

  /* ---------------------------------------------------------
     9. NAV / SERVICE PILL ACTIVE STATE
     --------------------------------------------------------- */
  document.querySelectorAll('.svc-pills .spill').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.svc-pills .spill').forEach(function (x) { x.classList.remove('is-active'); });
      b.classList.add('is-active');
    });
  });

  // Scrollspy for the homepage where nav pills are #anchors. Skip when hrefs are page URLs
  // (internal pages already set .is-active in the HTML).
  (function navSpy() {
    const links = Array.prototype.slice.call(document.querySelectorAll('.npill'))
      .filter(function (l) { return (l.getAttribute('href') || '').startsWith('#'); });
    if (!links.length) return;
    const targets = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });
    function spy() {
      let best = 0;
      targets.forEach(function (t, i) {
        if (!t) return;
        const r = t.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.4) best = i;
      });
      links.forEach(function (l, i) { l.classList.toggle('is-active', i === best); });
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  })();

  /* ---------------------------------------------------------
     10. rAF SCROLL LOOP
     --------------------------------------------------------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { paintReveals(); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () {
    paintReveals();
    // regenerate SVG fallbacks at the new size, but keep any real image already loaded
    document.querySelectorAll('[data-ph]').forEach(function (el) {
      if (el.dataset.imgLoaded === '1') return;
      const cfg = PH[el.dataset.ph];
      if (!cfg) return;
      const r = el.getBoundingClientRect();
      el.style.backgroundImage = svgURI(cfg, Math.max(60, Math.round(r.width)), Math.max(60, Math.round(r.height)));
    });
  });
  paintReveals();

  /* ---------------------------------------------------------
     11. APPOINTMENT MULTI-STEP FORM (appointment.html)
     --------------------------------------------------------- */
  (function apptForm() {
    const form = document.getElementById('apptForm');
    if (!form) return;
    const steps = form.querySelectorAll('.appt-step');
    const progress = form.parentElement.querySelector('.appt-progress');
    const thanks = document.getElementById('apptThanks');

    function show(n) {
      steps.forEach(function (s) { s.classList.toggle('is-active', +s.dataset.step === n); });
      if (progress) {
        progress.querySelectorAll('li').forEach(function (li) {
          const step = +li.dataset.step;
          li.classList.toggle('is-active', step === n);
          li.classList.toggle('is-done', step < n);
        });
      }
      window.scrollTo({ top: form.getBoundingClientRect().top + window.scrollY - 80, behavior: 'smooth' });
    }

    form.querySelectorAll('[data-next]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const currentStep = btn.closest('.appt-step');
        const required = currentStep.querySelectorAll('[required]');
        for (const r of required) {
          if (!r.checkValidity()) { r.reportValidity(); return; }
        }
        show(+btn.dataset.next);
      });
    });
    form.querySelectorAll('[data-prev]').forEach(function (btn) {
      btn.addEventListener('click', function () { show(+btn.dataset.prev); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (thanks) {
        steps.forEach(function (s) { s.style.display = 'none'; });
        if (progress) progress.style.display = 'none';
        thanks.hidden = false;
      }
    });
  })();

  /* ---------------------------------------------------------
     12. CATEGORY SUBNAV — active pill on scroll (services / faq)
     --------------------------------------------------------- */
  (function catnav() {
    const nav = document.querySelector('.catnav-inner');
    if (!nav) return;
    const pills = Array.prototype.slice.call(nav.querySelectorAll('.catpill'));
    const targets = pills.map(function (p) { return document.querySelector(p.getAttribute('href')); });
    function spy() {
      let best = 0;
      targets.forEach(function (t, i) {
        if (!t) return;
        const r = t.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.35) best = i;
      });
      pills.forEach(function (p, i) { p.classList.toggle('is-active', i === best); });
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  })();

  /* ---------------------------------------------------------
     13. HERO SCROLL-SCRUB FRAME SEQUENCE (Apple-product-page style)
     ---------------------------------------------------------
     101 WebP frames under public/frames/hero/ pinned by a 250vh spacer.
     Scroll → target index (0..100). rAF → lerp current toward target
     with factor 0.12 → redraw canvas only when Math.round(current)
     changes. Cover-fit + LEFT-third crop bias so the headline stays
     clear. devicePixelRatio-aware.

     Fallback:
       - viewports < 768px OR prefers-reduced-motion → skip the scrub
         entirely; poster src is swapped to frame_100 (resting frame)
         and no frames are downloaded.
       - if any frame fails to decode we tolerate the gap and draw the
         nearest neighbour that did load.
   --------------------------------------------------------- */
  (function heroScrollScrub() {
    const canvas = document.getElementById('heroCanvas');
    const poster = document.getElementById('heroPoster');
    const spacer = document.querySelector('.hero-scroll');
    const heroEl = document.querySelector('.hero');
    if (!canvas || !spacer || !heroEl || !poster) return;

    const FRAME_COUNT = 101;
    const framePath = function (i) {
      return 'public/frames/hero/frame_' + String(i).padStart(3, '0') + '.webp';
    };
    const CROP_X = 0.15; // ← left-third bias: 0 = flush left, 0.5 = centered

    // Fallback paths — skip the sequence entirely.
    const mediaMobile  = window.matchMedia('(max-width: 768px)');
    const mediaReduce  = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaMobile.matches || mediaReduce.matches || !canvas.getContext) {
      poster.src = framePath(FRAME_COUNT - 1);
      return;
    }

    // Preload all frames as decoded Image objects. Tolerate individual failures.
    const frames = new Array(FRAME_COUNT);
    function loadOne(i) {
      return new Promise(function (resolve) {
        const img = new Image();
        img.onload = function () {
          const p = img.decode ? img.decode().catch(function () {}) : Promise.resolve();
          p.then(function () { frames[i] = img; resolve(); });
        };
        img.onerror = function () { resolve(); };
        img.src = framePath(i);
      });
    }
    const loaders = [];
    for (let i = 0; i < FRAME_COUNT; i++) loaders.push(loadOne(i));

    Promise.all(loaders).then(function () {
      // If frame_0 failed too, we have no baseline — bail to poster fallback.
      let baseline = -1;
      for (let i = 0; i < FRAME_COUNT; i++) { if (frames[i]) { baseline = i; break; } }
      if (baseline < 0) { poster.src = framePath(FRAME_COUNT - 1); return; }
      start(baseline);
    });

    function start(baseline) {
      const ctx = canvas.getContext('2d');
      let cw = 0, ch = 0, dpr = 1;

      function resize() {
        dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        cw = Math.max(1, Math.round(rect.width));
        ch = Math.max(1, Math.round(rect.height));
        canvas.width  = Math.round(cw * dpr);
        canvas.height = Math.round(ch * dpr);
        // Re-draw the latest known frame at the new size.
        draw(Math.round(current));
      }

      // Cover-fit draw with LEFT-third bias. Nearest neighbour if the target
      // frame failed to load.
      function draw(idx) {
        let img = frames[idx];
        if (!img) {
          for (let step = 1; step < FRAME_COUNT; step++) {
            if (frames[idx - step]) { img = frames[idx - step]; break; }
            if (frames[idx + step]) { img = frames[idx + step]; break; }
          }
          if (!img) return;
        }
        const iw = img.naturalWidth, ih = img.naturalHeight;
        const scale = Math.max(cw / iw, ch / ih);
        const dw = iw * scale, dh = ih * scale;
        const dx = (cw - dw) * CROP_X;
        const dy = (ch - dh) * 0.5;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      // Map scroll progress through the spacer → target frame index.
      function computeTarget() {
        const rect = spacer.getBoundingClientRect();
        const heroH = heroEl.getBoundingClientRect().height;
        const scrubRange = rect.height - heroH;   // how much scroll drives the sequence
        if (scrubRange <= 0) return 0;
        // rect.top is 0 when the spacer's top reaches the viewport top; goes negative
        // as we scroll further. progress = 0..1 across scrubRange.
        const progress = Math.min(1, Math.max(0, -rect.top / scrubRange));
        return progress * (FRAME_COUNT - 1);
      }

      // rAF lerp loop. Only redraws when the rounded index changes.
      let target = 0, current = baseline, lastDrawn = -1, running = false;
      function tick() {
        current += (target - current) * 0.12;
        if (Math.abs(target - current) < 0.01) current = target;
        const idx = Math.round(current);
        if (idx !== lastDrawn) {
          draw(idx);
          lastDrawn = idx;
        }
        if (current !== target) requestAnimationFrame(tick);
        else running = false;
      }
      function schedule() {
        target = computeTarget();
        if (!running) { running = true; requestAnimationFrame(tick); }
      }

      // Wire it up.
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', function () { resize(); schedule(); });
      resize();
      draw(baseline);
      canvas.classList.add('is-ready');
      // First-paint sync so the initial index reflects the current scroll position.
      schedule();
    }
  })();
})();
