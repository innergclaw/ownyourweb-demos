/* Jones Haus Interiors — site behaviour */

/* ===== EDIT HERE =====================================================
   OUR CREATIONS — four arched cards, per the approved reference.
   Each card opens an on-site viewer that steps through its items
   (photos and/or videos). Only the client's own work goes here.
   Videos: portrait 9:16 MP4 (H.264) in assets/videos/.
   ==================================================================== */
const PORTFOLIO = [
  {
    title: 'Balloon Styling',
    cover: 'assets/portfolio/cover-bridal-shower.jpg',
    alt: 'Green, ivory and gold balloon garland at a bridal shower with oversized paper flowers',
    items: [
      { type: 'image', src: 'assets/portfolio/bridal-shower.jpg', alt: 'Bridal shower balloon installation in sage green, ivory and gold' },
      { type: 'image', src: 'assets/portfolio/arch-red-carpet.jpg', alt: 'Silver, ivory and gold balloon arch with gold sequin wall and red carpet' },
      { type: 'image', src: 'assets/portfolio/arch-gold-stage.jpg', alt: 'Balloon arch with clear orbs, gold sequin wall and red stage' },
      { type: 'video', src: 'assets/videos/03-balloons.mp4', poster: 'assets/portfolio/arch-gold-stage.jpg' },
    ],
  },
  {
    title: 'Interiors',
    cover: 'assets/portfolio/cover-interiors.jpg',
    alt: 'Living room styled with a grey sectional, monochrome art and a slatted wood wall',
    items: [
      { type: 'video', src: 'assets/videos/02-home.mp4', poster: 'assets/portfolio/cover-interiors.jpg' },
    ],
  },
  {
    title: 'Glam Spaces',
    cover: 'assets/portfolio/cover-pink-celebration.jpg',
    alt: 'Pink celebration space with velvet chairs, pink and gold balloon clusters and dressed tables',
    items: [
      { type: 'video', src: 'assets/videos/05-event-space.mp4', poster: 'assets/portfolio/cover-pink-celebration.jpg' },
    ],
  },
  {
    title: 'Event Design',
    cover: 'assets/portfolio/cover-hollywood.jpg',
    alt: 'Hollywood-themed installation with marquee stars and black, gold and red balloons',
    items: [
      { type: 'video', src: 'assets/videos/01-balloons.mp4', poster: 'assets/portfolio/cover-hollywood.jpg' },
    ],
  },
];

/* CONSULTATION FORM DELIVERY
   Paste a form endpoint here to have inquiries emailed to the business, e.g.
   Formspree:  'https://formspree.io/f/xxxxxxxx'
   FormSubmit: 'https://formsubmit.co/ajax/hello@example.com'
   Left empty, the form runs in demo mode (shows the confirmation, sends nothing). */
const FORM_ENDPOINT = '';
/* =================================================================== */

(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header state + active nav ---------- */
  const header = document.getElementById('siteHeader');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 30);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
  const navLinks = [...document.querySelectorAll('[data-nav]')];
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === e.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['home', 'work', 'consultation'].forEach((id) => spy.observe(document.getElementById(id)));
  }

  /* ---------- Our Creations cards ---------- */
  const cardsEl = document.getElementById('cards');
  PORTFOLIO.forEach((group, gi) => {
    const li = document.createElement('li');
    const hasVideo = group.items.some((it) => it.type === 'video');
    const words = group.title.split(' ');
    li.innerHTML = `
      <button type="button" class="card" aria-label="${group.title} — open portfolio">
        <img src="${group.cover}" alt="${group.alt}" loading="lazy" decoding="async" width="720" height="960">
        <span class="card-kind" aria-hidden="true">${hasVideo ? 'Watch' : 'View'}</span>
        <span class="card-label">${words.join('<br>')}<span class="arrow" aria-hidden="true">→</span></span>
      </button>`;
    li.querySelector('.card').addEventListener('click', () => openViewer(gi));
    cardsEl.appendChild(li);
  });

  /* ---------- Viewer: photos + videos on-site ---------- */
  const viewer = document.getElementById('viewer');
  const frame = document.getElementById('viewerFrame');
  const vImg = document.getElementById('viewerImage');
  const vVid = document.getElementById('viewerVideo');
  const vTitle = document.getElementById('viewerTitle');
  const vCount = document.getElementById('viewerCount');
  // flatten every item so the arrows move through the whole portfolio
  const flat = [];
  PORTFOLIO.forEach((g, gi) => g.items.forEach((it, ii) => flat.push({ ...it, group: gi, index: ii })));
  let pos = 0;
  let lastFocus = null;

  function show(p) {
    pos = (p + flat.length) % flat.length;
    const it = flat[pos];
    const g = PORTFOLIO[it.group];
    vTitle.textContent = g.title;
    vCount.textContent = g.items.length > 1 ? `${it.index + 1} / ${g.items.length}` : '';
    vVid.pause();
    if (it.type === 'video') {
      frame.classList.remove('is-photo');
      vImg.hidden = true;
      vVid.hidden = false;
      vVid.poster = it.poster || '';
      vVid.src = it.src;
      vVid.onerror = () => { vVid.hidden = true; vImg.src = it.poster || g.cover; vImg.alt = g.alt; vImg.hidden = false; };
      vVid.play().catch(() => {});
    } else {
      frame.classList.add('is-photo');
      vVid.removeAttribute('src'); vVid.load(); vVid.hidden = true;
      vImg.src = it.src; vImg.alt = it.alt || g.alt; vImg.hidden = false;
    }
  }
  function openViewer(groupIndex) {
    lastFocus = document.activeElement;
    viewer.hidden = false;
    root.classList.add('viewer-open');
    show(flat.findIndex((it) => it.group === groupIndex));
    viewer.querySelector('.viewer-close').focus({ preventScroll: true });
  }
  function closeViewer() {
    vVid.pause(); vVid.removeAttribute('src'); vVid.load();
    viewer.hidden = true;
    root.classList.remove('viewer-open');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  viewer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) closeViewer();
    const step = e.target.closest('[data-step]');
    if (step) show(pos + Number(step.dataset.step));
  });
  document.addEventListener('keydown', (e) => {
    if (viewer.hidden) return;
    if (e.key === 'Escape') closeViewer();
    if (e.key === 'ArrowRight') show(pos + 1);
    if (e.key === 'ArrowLeft') show(pos - 1);
    if (e.key === 'Tab') { // keep focus inside the dialog
      const f = [...viewer.querySelectorAll('button, video[controls]')].filter((n) => !n.hidden && n.offsetParent);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let sx = null;
  viewer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(pos + (dx < 0 ? 1 : -1));
  });

  /* ---------- Gentle reveal on scroll ---------- */
  const revealTargets = document.querySelectorAll('.hero-copy > *, .hero-photo, .section-title, .cards li, .founder-photo, .founder-copy > *, .consult-copy, .consult-form-wrap');
  if (!reduce && 'IntersectionObserver' in window) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); ro.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealTargets.forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 0.08}s`;
      ro.observe(el);
    });
  }

  /* ---------- Consultation form ---------- */
  const form = document.getElementById('consultForm');
  const thanks = document.getElementById('thanks');
  const err = document.getElementById('formError');
  const submit = document.getElementById('formSubmit');
  const fv = (n) => form.elements.namedItem(n).value.trim();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    err.textContent = '';
    let firstBad = null;
    form.querySelectorAll('[required]').forEach((f) => {
      const bad = !f.value.trim();
      f.closest('.field').classList.toggle('is-invalid', bad);
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) { err.textContent = 'Please fill in each field so we can reach you.'; firstBad.focus(); return; }
    if (fv('_gotcha')) return; // bot

    const data = {
      name: fv('name'),
      contact: fv('contact'),
      project: fv('project'),
      _subject: 'New consultation inquiry — Jones Haus Interiors website',
    };
    const label = submit.innerHTML;
    submit.disabled = true; submit.textContent = 'Sending…';
    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error('Request failed');
      } else {
        console.info('[Jones Haus] Demo mode — inquiry not sent. Set FORM_ENDPOINT in script.js.', data);
        await new Promise((r) => setTimeout(r, 700));
      }
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    } catch (ex) {
      err.textContent = 'Something went wrong sending your message. Please try again, or reach us on Instagram.';
      submit.disabled = false; submit.innerHTML = label;
    }
  });
  form.querySelectorAll('input, textarea').forEach((f) => f.addEventListener('input', () => f.closest('.field').classList.remove('is-invalid')));
  const idea = document.getElementById('fIdea');
  idea.addEventListener('input', () => { idea.style.height = 'auto'; idea.style.height = idea.scrollHeight + 2 + 'px'; });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
