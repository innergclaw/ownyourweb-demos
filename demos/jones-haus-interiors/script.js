/* Jones Haus Interiors — site behaviour */

/* ===== EDIT HERE =====================================================
   All content below is authentic Jones Haus Interiors work.
   Add, remove or reorder entries freely; the page builds itself from them.
   gallery items: { type: 'image', src, alt } or { type: 'video', src, poster }
   ==================================================================== */
const IMG = (name, w) => `assets/img/${name}-${w}.webp`;

/* Featured Work carousel (one project per slide) */
const FEATURED = [
  {
    title: 'Bride in Bloom',
    description: 'A sophisticated bridal shower blending elevated balloon artistry, florals, and timeless design.',
    image: { src: IMG('bride-in-bloom-v2', 1122), srcset: `${IMG('bride-in-bloom-v2', 700)} 700w, ${IMG('bride-in-bloom-v2', 1122)} 1122w`, alt: 'Bride in Bloom bridal shower: sage green, ivory, silver and gold balloons with oversized white florals beneath gold lettering', position: '50% 38%' },
    gallery: [
      { type: 'image', src: IMG('bride-in-bloom-v2', 1122), alt: 'Bride in Bloom bridal shower balloon installation' },
      { type: 'image', src: IMG('bride-in-bloom', 1089), alt: 'Bride in Bloom installation, alternate view' },
    ],
  },
  {
    title: 'A Night in Hollywood',
    description: 'A red-carpet celebration framed by marquee stars, a crystal chandelier, and black, gold and red balloon artistry.',
    image: { src: IMG('hollywood', 895), srcset: `${IMG('hollywood', 600)} 600w, ${IMG('hollywood', 895)} 895w`, alt: 'Hollywood-themed installation with marquee stars, film reels and black, gold and red balloons', position: '50% 30%' },
    gallery: [
      { type: 'image', src: IMG('hollywood', 895), alt: 'A Night in Hollywood installation' },
      { type: 'video', src: 'assets/videos/01-balloons.mp4', poster: IMG('hollywood-video-poster', 720) },
    ],
  },
  {
    title: 'Pink Celebration',
    description: 'A blush-to-fuchsia celebration with velvet lounge seating, layered balloon clusters, and dressed tables.',
    image: { src: IMG('pink-celebration-v2', 921), srcset: `${IMG('pink-celebration-v2', 700)} 700w, ${IMG('pink-celebration-v2', 921)} 921w`, alt: 'Pink celebration table with rose centerpiece, striped awning shelf and metallic pink balloons', position: '50% 48%' },
    gallery: [
      { type: 'image', src: IMG('pink-celebration-v2', 921), alt: 'Pink celebration tablescape' },
      { type: 'image', src: IMG('pink-celebration', 720), alt: 'Pink celebration lounge' },
      { type: 'video', src: 'assets/videos/05-event-space.mp4', poster: IMG('pink-celebration', 720) },
    ],
  },
];

/* Our Creations categories (three arches) */
const CATEGORIES = [
  {
    title: 'Balloon Artistry',
    cover: { src: IMG('balloon-artistry-gold-pearl', 700), alt: 'Gold, pearl and silver balloon installation against a gold sequin wall', position: '40% 42%' },
    gallery: [
      { type: 'image', src: IMG('balloon-artistry-gold-pearl', 941), alt: 'Gold, pearl and silver balloon installation with gold sequin wall' },
      { type: 'image', src: IMG('hero-silver-arch', 1120), alt: 'Silver, pearl and clear balloon garland around a tiered ivory arch' },
      { type: 'image', src: IMG('arch-red-carpet', 1177), alt: 'Silver, ivory and gold balloon arch with gold sequin wall and red carpet' },
      { type: 'image', src: IMG('arch-gold-stage', 1122), alt: 'Balloon arch with clear orbs, gold sequin wall and red stage' },
      { type: 'image', src: IMG('bride-in-bloom-v2', 1122), alt: 'Bride in Bloom bridal shower installation' },
      { type: 'video', src: 'assets/videos/03-balloons.mp4', poster: IMG('arch-gold-stage', 700) },
    ],
  },
  {
    title: 'Interior Styling',
    cover: { src: IMG('interiors-living-room-v2', 700), alt: 'Living room with a grey sectional, monochrome art, slatted wood wall and round fluted coffee table', position: '40% 55%' },
    gallery: [
      { type: 'image', src: IMG('interiors-living-room-v2', 1086), alt: 'Styled living room by Jones Haus Interiors' },
      { type: 'video', src: 'assets/videos/02-home.mp4', poster: IMG('interiors-living-room', 720) },
    ],
  },
  {
    title: 'Event Design',
    cover: { src: IMG('hollywood', 600), alt: 'Hollywood-themed installation with marquee stars and black, gold and red balloons', position: '50% 28%' },
    gallery: [
      { type: 'image', src: IMG('hollywood', 895), alt: 'A Night in Hollywood installation' },
      { type: 'video', src: 'assets/videos/01-balloons.mp4', poster: IMG('hollywood-video-poster', 720) },
      { type: 'image', src: IMG('pink-celebration-v2', 921), alt: 'Pink celebration tablescape' },
      { type: 'image', src: IMG('pink-celebration', 720), alt: 'Pink celebration lounge' },
      { type: 'video', src: 'assets/videos/05-event-space.mp4', poster: IMG('pink-celebration', 720) },
    ],
  },
];

/* CONSULTATION FORM DELIVERY — required before launch.
   Paste a form endpoint that emails the business, e.g.
   Formspree:  'https://formspree.io/f/xxxxxxxx'
   FormSubmit: 'https://formsubmit.co/ajax/hello@example.com'
   While empty, the form does NOT pretend to send: it tells visitors to use Instagram. */
const FORM_ENDPOINT = '';
/* =================================================================== */

(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- Header: scroll state, active link, mobile menu ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = [...document.querySelectorAll('[data-nav]')];
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) navLinks.forEach((a) => {
          const on = a.dataset.nav === e.target.id;
          a.classList.toggle('is-active', on);
          on ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'work', 'services', 'consultation'].forEach((id) => spy.observe(document.getElementById(id)));
  }

  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    root.classList.toggle('menu-open', open);
    if (open) nav.querySelector('a').focus();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });

  /* ---------- Gallery lightbox ---------- */
  const viewer = document.getElementById('viewer');
  const frame = document.getElementById('viewerFrame');
  const vImg = document.getElementById('viewerImage');
  const vVid = document.getElementById('viewerVideo');
  const vTitle = document.getElementById('viewerTitle');
  const vCount = document.getElementById('viewerCount');
  const vPrev = viewer.querySelector('.viewer-prev');
  const vNext = viewer.querySelector('.viewer-next');
  let gallery = null, gIndex = 0, lastFocus = null;

  function showItem(i) {
    gIndex = (i + gallery.items.length) % gallery.items.length;
    const it = gallery.items[gIndex];
    vTitle.textContent = gallery.title;
    vCount.textContent = gallery.items.length > 1 ? `${gIndex + 1} / ${gallery.items.length}` : '';
    vVid.pause();
    if (it.type === 'video') {
      frame.classList.add('is-video');
      vImg.hidden = true; vVid.hidden = false;
      vVid.poster = it.poster || '';
      vVid.src = it.src;
      vVid.onerror = () => { vVid.hidden = true; vImg.src = it.poster || ''; vImg.alt = gallery.title; vImg.hidden = false; };
      vVid.play().catch(() => {});
    } else {
      frame.classList.remove('is-video');
      vVid.removeAttribute('src'); vVid.load(); vVid.hidden = true;
      vImg.src = it.src; vImg.alt = it.alt || gallery.title; vImg.hidden = false;
    }
  }
  function openGallery(title, items) {
    lastFocus = document.activeElement;
    gallery = { title, items };
    const multi = items.length > 1;
    vPrev.disabled = !multi; vNext.disabled = !multi;
    viewer.hidden = false;
    root.classList.add('viewer-open');
    showItem(0);
    viewer.querySelector('.viewer-close').focus({ preventScroll: true });
  }
  function closeGallery() {
    vVid.pause(); vVid.removeAttribute('src'); vVid.load();
    viewer.hidden = true;
    root.classList.remove('viewer-open');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  viewer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeGallery();
    const step = e.target.closest('[data-step]');
    if (step && !step.disabled) showItem(gIndex + Number(step.dataset.step));
  });
  document.addEventListener('keydown', (e) => {
    if (viewer.hidden) return;
    if (e.key === 'Escape') closeGallery();
    if (e.key === 'ArrowRight' && gallery.items.length > 1) showItem(gIndex + 1);
    if (e.key === 'ArrowLeft' && gallery.items.length > 1) showItem(gIndex - 1);
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...viewer.querySelectorAll('button:not([disabled]), video[controls]')].filter((n) => !n.hidden && n.offsetParent);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let vsx = null;
  viewer.addEventListener('touchstart', (e) => { vsx = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (vsx === null || !gallery || gallery.items.length < 2) return;
    const dx = e.changedTouches[0].clientX - vsx; vsx = null;
    if (Math.abs(dx) > 60) showItem(gIndex + (dx < 0 ? 1 : -1));
  });

  /* ---------- 04 Featured Work carousel ---------- */
  const carousel = document.getElementById('carousel');
  const vp = document.getElementById('carouselViewport');
  const dots = document.getElementById('carouselDots');
  let current = 0, timer = null, paused = false;

  FEATURED.forEach((p, i) => {
    const slide = document.createElement('article');
    slide.className = 'slide';
    slide.setAttribute('role', 'group');
    slide.setAttribute('aria-roledescription', 'slide');
    slide.setAttribute('aria-label', `${i + 1} of ${FEATURED.length}: ${p.title}`);
    slide.innerHTML = `
      <div class="slide-media">
        <img src="${esc(p.image.src)}" srcset="${esc(p.image.srcset)}" sizes="(max-width: 900px) 92vw, 640px"
             alt="${esc(p.image.alt)}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"
             style="object-position:${p.image.position || '50% 50%'}">
      </div>
      <div class="slide-info">
        <p class="slide-label">Featured work</p>
        <h3 class="slide-title">${esc(p.title)}</h3>
        <p class="slide-desc">${esc(p.description)}</p>
        <button type="button" class="text-link" data-project="${i}">View Project <span class="arrow" aria-hidden="true">→</span></button>
      </div>`;
    vp.appendChild(slide);
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('aria-label', `Show ${p.title}`);
    dot.addEventListener('click', () => { go(i); restart(); });
    dots.appendChild(dot);
  });
  const slides = [...vp.children];
  const dotBtns = [...dots.children];

  function go(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach((s, n) => {
      const on = n === current;
      s.classList.toggle('is-active', on);
      s.setAttribute('aria-hidden', String(!on));
      s.querySelectorAll('button').forEach((b) => (b.tabIndex = on ? 0 : -1));
    });
    dotBtns.forEach((d, n) => d.setAttribute('aria-current', String(n === current)));
  }
  function restart() {
    clearInterval(timer);
    if (reduce || paused || slides.length < 2) return;
    timer = setInterval(() => go(current + 1), 7000); // slow, elegant autoplay
  }
  const pause = () => { paused = true; clearInterval(timer); };
  const resume = () => { paused = false; restart(); };

  carousel.querySelectorAll('.carousel-arrow').forEach((b) => b.addEventListener('click', () => { go(current + Number(b.dataset.dir)); restart(); }));
  vp.addEventListener('click', (e) => {
    const b = e.target.closest('[data-project]');
    if (b) { const p = FEATURED[Number(b.dataset.project)]; pause(); openGallery(p.title, p.gallery); }
  });
  carousel.addEventListener('mouseenter', pause);
  carousel.addEventListener('mouseleave', () => { if (viewer.hidden) resume(); });
  carousel.addEventListener('focusin', pause);
  carousel.addEventListener('focusout', (e) => { if (!carousel.contains(e.relatedTarget)) resume(); });
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { go(current + 1); }
    if (e.key === 'ArrowLeft') { go(current - 1); }
  });
  document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : restart()));
  // touch swipe
  let sx = null, sy = null;
  vp.addEventListener('touchstart', (e) => { pause(); sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  vp.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(current + (dx < 0 ? 1 : -1));
    setTimeout(resume, 4000);
  });
  go(0); restart();

  /* ---------- 05 Our Creations ---------- */
  const arches = document.getElementById('arches');
  CATEGORIES.forEach((c) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <button type="button" class="arch-card" aria-label="${esc(c.title)} — open gallery">
        <span class="arch-frame"><img src="${esc(c.cover.src)}" alt="${esc(c.cover.alt)}" loading="lazy" decoding="async" style="object-position:${c.cover.position || '50% 50%'}"></span>
        <span class="arch-title">${esc(c.title)}</span>
      </button>`;
    li.querySelector('button').addEventListener('click', () => openGallery(c.title, c.gallery));
    arches.appendChild(li);
  });

  /* ---------- Gentle reveal on scroll ---------- */
  if (!reduce && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.hero-copy > *, .featured .carousel, .section-title, .arches li, .founder-photo, .founder-copy > *, .cta-inner, .consult-head, .form');
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    targets.forEach((el, i) => { el.classList.add('reveal'); el.style.transitionDelay = `${(i % 4) * 0.08}s`; ro.observe(el); });
  }

  /* ---------- 08 Consultation form ---------- */
  const form = document.getElementById('consultForm');
  const thanks = document.getElementById('thanks');
  const status = document.getElementById('formStatus');
  const submit = document.getElementById('formSubmit');
  const fields = {
    name: { el: document.getElementById('fName'), msg: 'Please share your name.' },
    contact: { el: document.getElementById('fContact'), msg: 'Please add an email or phone number.' },
    project: { el: document.getElementById('fIdea'), msg: 'Tell us a little about your project.' },
  };
  const dateEl = document.getElementById('fDate');
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateEl.min = today.toISOString().slice(0, 10);
  const looksLikeContact = (v) => /\S+@\S+\.\S+/.test(v) || v.replace(/\D/g, '').length >= 10;

  function validate() {
    let first = null;
    Object.entries(fields).forEach(([key, f]) => {
      const v = f.el.value.trim();
      let msg = v ? '' : f.msg;
      if (!msg && key === 'contact' && !looksLikeContact(v)) msg = 'Please enter a valid email or a 10-digit phone number.';
      f.el.closest('.field').classList.toggle('is-invalid', !!msg);
      f.el.setAttribute('aria-invalid', String(!!msg));
      document.getElementById(f.el.getAttribute('aria-describedby')).textContent = msg;
      if (msg && !first) first = f.el;
    });
    // project date is optional, but can't be in the past
    const dateMsg = dateEl.value && dateEl.value < dateEl.min ? 'Please choose today or a future date.' : '';
    dateEl.closest('.field').classList.toggle('is-invalid', !!dateMsg);
    dateEl.setAttribute('aria-invalid', String(!!dateMsg));
    document.getElementById('fDateErr').textContent = dateMsg;
    if (dateMsg && !first) first = dateEl;
    return first;
  }
  Object.values(fields).forEach((f) => f.el.addEventListener('input', () => {
    if (f.el.closest('.field').classList.contains('is-invalid')) validate();
  }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    const bad = validate();
    if (bad) { bad.focus(); return; }
    if (form.elements.namedItem('_gotcha').value) return; // bot

    if (!FORM_ENDPOINT) {
      status.textContent = 'Online inquiries are being connected. For now, please message us on Instagram @joneshaus_interiors.';
      return;
    }
    const label = submit.innerHTML;
    submit.disabled = true; submit.textContent = 'Sending…';
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.el.value.trim(),
          contact: fields.contact.el.value.trim(),
          project_date: dateEl.value || 'Not specified',
          project: fields.project.el.value.trim(),
          _subject: 'New consultation inquiry — Jones Haus Interiors website',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    } catch (ex) {
      status.textContent = 'Something went wrong sending your message. Please try again, or reach us on Instagram.';
      submit.disabled = false; submit.innerHTML = label;
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
