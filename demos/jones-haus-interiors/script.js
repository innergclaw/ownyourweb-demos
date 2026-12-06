/* Jones Haus Interiors — site behaviour */

/* ===== EDIT HERE =====================================================
   OUR CREATIONS — five interchangeable arched cards.
   To swap content: change the title/poster/video below. Drop the original
   MP4 files in assets/videos/ (portrait 9:16, H.264, ideally < 15 MB each).
   Clicking a card plays its video in an on-site viewer. If a video file is
   missing, the viewer shows the cover image with "Video coming soon".
   ==================================================================== */
const CREATIONS = [
  { title: 'Balloon Styling', poster: 'assets/posters/01-balloons.jpg',    video: 'assets/videos/01-balloons.mp4',    instagram: 'https://www.instagram.com/reel/DZGlvPeBrY1/' },
  { title: 'Interiors',       poster: 'assets/posters/02-home.jpg',        video: 'assets/videos/02-home.mp4',        instagram: 'https://www.instagram.com/reel/Dc9ShpdOfwt/' },
  { title: 'Balloon Design',  poster: 'assets/posters/03-balloons.jpg',    video: 'assets/videos/03-balloons.mp4',    instagram: 'https://www.instagram.com/reel/DZ8qa7XOXb_/' },
  { title: 'Glam Spaces',     poster: 'assets/posters/04-home.jpg',        video: 'assets/videos/04-home.mp4',        instagram: 'https://www.instagram.com/reel/DPg0evxDe4X/' },
  { title: 'Event Design',    poster: 'assets/posters/05-event-space.jpg', video: 'assets/videos/05-event-space.mp4', instagram: 'https://www.instagram.com/reel/DLiPqy1yi_f/' },
];

/* CONSULTATION FORM DELIVERY
   Paste a form endpoint here to have inquiries emailed to the business, e.g.
   Formspree:  'https://formspree.io/f/xxxxxxxx'
   FormSubmit: 'https://formsubmit.co/ajax/hello@example.com'
   Left empty, the form runs in demo mode (shows the confirmation, sends nothing). */
const FORM_ENDPOINT = '';

/* SPLASH VIDEO — the walk-in intro. 'wide' plays on landscape screens,
   'tall' on phones. Swap these for local files (e.g. assets/videos/splash-wide.mp4)
   once downloaded. If a video can't load, the still photo does a slow push-in instead. */
const SPLASH_VIDEO = {
  wide: 'https://d8j0ntlcm91z4.cloudfront.net/user_3LtpTzMFf1kM7B6kCX6xTDXXjok/hf_20261206_191342_cbe121f9-2eb4-4424-97c3-1c6d2c9da0ad.mp4',
  tall: 'https://d8j0ntlcm91z4.cloudfront.net/user_3LtpTzMFf1kM7B6kCX6xTDXXjok/hf_20261206_191241_30a27788-5be8-4d58-b415-7803ef17bc0b.mp4',
};
/* =================================================================== */

(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const touch = window.matchMedia('(hover: none)').matches;

  /* ---------- Balloon arrangements ---------- */
  const hero = document.querySelector('.hero');
  const heroSvg = document.getElementById('heroBalloons');
  Balloons.cascade(heroSvg, 400, 400, {
    seed: 31, steps: 9, scale: 0.95, sparkles: 8, oversizeEvery: 3, thickness: 1.15,
    points: [[0.12, 0.92], [0.3, 0.45], [0.62, 0.62], [0.9, 0.2]],
  });
  // Our Creations: balloon cascades framing both sides of the section.
  const sideSvgs = [document.getElementById('sideLeft'), document.getElementById('sideRight')].filter(Boolean);
  if (sideSvgs.length === 2) {
  Balloons.cascade(sideSvgs[0], 300, 900, {
    seed: 8, steps: 14, scale: 0.9, sparkles: 8, oversizeEvery: 4, thickness: 1.1,
    points: [[0.3, -0.02], [1.0, 0.26], [-0.1, 0.6], [0.5, 1.0]],
  });
  Balloons.cascade(sideSvgs[1], 300, 900, {
    seed: 19, steps: 14, scale: 0.9, sparkles: 8, oversizeEvery: 4, thickness: 1.1,
    points: [[0.7, -0.02], [0.0, 0.3], [1.1, 0.62], [0.5, 1.0]],
  });
  }

  const live = (node) => node.classList.add('is-live');
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { live(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.2 }) : null;

  function startPage() {
    live(hero); live(heroSvg);
    sideSvgs.forEach((svg) => (io ? io.observe(svg) : live(svg)));
  }

  /* ---------- Splash: walk-in video, white wash, site fades up ---------- */
  const splash = document.getElementById('splash');
  if (root.classList.contains('has-splash')) {
    const sv = document.getElementById('splashVideo');
    let done = false, whiteTimer = null;
    const finish = () => {
      if (done) return; done = true;
      clearTimeout(whiteTimer);
      try { sessionStorage.setItem('jhi-splash', 'seen'); } catch (e) {}
      splash.classList.add('is-white');
      setTimeout(() => {
        root.classList.add('splash-done');
        startPage();
        splash.classList.add('is-leaving');
        setTimeout(() => splash.remove(), 1200);
      }, reduce ? 200 : 850);
    };
    const useStill = () => {
      splash.classList.remove('is-waiting');
      splash.classList.add('use-still');
      whiteTimer = setTimeout(finish, reduce ? 900 : 3900);
    };
    const tallScreen = window.innerHeight > window.innerWidth;
    const src = (tallScreen ? SPLASH_VIDEO.tall : SPLASH_VIDEO.wide) || SPLASH_VIDEO.wide || SPLASH_VIDEO.tall;
    if (reduce || !src) {
      useStill();
    } else {
      sv.src = src;
      const giveUp = setTimeout(() => { sv.pause(); useStill(); }, 3500);
      sv.addEventListener('playing', () => {
        clearTimeout(giveUp);
        splash.classList.remove('is-waiting');
        const lead = 0.9; // start the white wash just before the clip ends
        const ms = Math.max(1200, ((sv.duration || 5) - sv.currentTime - lead) * 1000);
        whiteTimer = setTimeout(finish, ms);
      }, { once: true });
      sv.addEventListener('error', () => { clearTimeout(giveUp); useStill(); }, { once: true });
      sv.play().catch(() => {});
    }
    document.getElementById('splashSkip').addEventListener('click', finish);
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape' || e.key === 'Enter') { finish(); document.removeEventListener('keydown', esc); } });
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', finish));
  } else {
    splash.remove();
    root.classList.add('splash-done');
    startPage();
  }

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

  /* ---------- Our Creations: cards + on-site video viewer ---------- */
  const cardsEl = document.getElementById('cards');
  const viewer = document.getElementById('viewer');
  const vVideo = document.getElementById('viewerVideo');
  const vPoster = document.getElementById('viewerPoster');
  const vSoon = document.getElementById('viewerSoon');
  const vTitle = document.getElementById('viewerTitle');
  let current = -1;
  let lastFocus = null;

  CREATIONS.forEach((item, i) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('aria-label', `${item.title} — play video`);
    card.innerHTML = `
      <img src="${item.poster}" alt="" loading="lazy" decoding="async">
      <span class="card-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 4.5v15l12.5-7.5z"/></svg></span>
      <span class="card-label">${item.title}<span class="arrow" aria-hidden="true">→</span></span>`;
    card.addEventListener('click', () => open(i));
    cardsEl.appendChild(card);
  });

  function show(i) {
    current = (i + CREATIONS.length) % CREATIONS.length;
    const item = CREATIONS[current];
    vTitle.textContent = item.title;
    vPoster.src = item.poster;
    vVideo.pause();
    if (item.video) {
      vVideo.poster = item.poster;
      vVideo.src = item.video;
      vVideo.hidden = false;
      vSoon.hidden = true;
      vVideo.onerror = () => { vVideo.hidden = true; vSoon.hidden = false; };
      vVideo.play().catch(() => {});
    } else {
      vVideo.hidden = true;
      vSoon.hidden = false;
    }
  }
  function open(i) {
    lastFocus = document.activeElement;
    viewer.hidden = false;
    root.classList.add('viewer-open');
    show(i);
    viewer.querySelector('.viewer-close').focus({ preventScroll: true });
  }
  function close() {
    vVideo.pause();
    vVideo.removeAttribute('src');
    vVideo.load();
    viewer.hidden = true;
    root.classList.remove('viewer-open');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  viewer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) close();
    const step = e.target.closest('[data-step]');
    if (step) show(current + Number(step.dataset.step));
  });
  document.addEventListener('keydown', (e) => {
    if (viewer.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });
  // swipe between videos on touch screens
  let sx = null;
  viewer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', (e) => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 60) show(current + (dx < 0 ? 1 : -1));
  });

  /* ---------- Consultation form ---------- */
  const form = document.getElementById('consultForm');
  const thanks = document.getElementById('thanks');
  const err = document.getElementById('formError');
  const submit = document.getElementById('formSubmit');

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
    const fv = (n) => form.elements.namedItem(n).value.trim();
    if (fv('_gotcha')) return; // bot

    const data = {
      name: fv('name'),
      contact: fv('contact'),
      project: fv('project'),
      _subject: 'New consultation inquiry — Jones Haus Interiors website',
    };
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
      submit.disabled = false; submit.textContent = 'Let’s Create';
    }
  });
  form.querySelectorAll('input, textarea').forEach((f) => f.addEventListener('input', () => f.closest('.field').classList.remove('is-invalid')));
  const idea = document.getElementById('fIdea');
  const grow = () => { idea.style.height = 'auto'; idea.style.height = idea.scrollHeight + 2 + 'px'; };
  idea.addEventListener('input', grow);

  document.getElementById('year').textContent = new Date().getFullYear();
})();
