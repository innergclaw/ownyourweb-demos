/* Jones Haus Interiors — site behaviour */

/* ===== EDIT HERE =====================================================
   OUR CREATIONS — five interchangeable panels.
   To swap content: change the title/poster/video below. Drop the original
   MP4 files in assets/videos/ (portrait 9:16, H.264, ideally < 15 MB each).
   If a video file is missing, the panel shows its cover image instead.
   ==================================================================== */
const CREATIONS = [
  { title: 'Balloons',    poster: 'assets/posters/01-balloons.jpg',    video: 'assets/videos/01-balloons.mp4',    instagram: 'https://www.instagram.com/reel/DZGlvPeBrY1/' },
  { title: 'Home',        poster: 'assets/posters/02-home.jpg',        video: 'assets/videos/02-home.mp4',        instagram: 'https://www.instagram.com/reel/Dc9ShpdOfwt/' },
  { title: 'Balloons',    poster: 'assets/posters/03-balloons.jpg',    video: 'assets/videos/03-balloons.mp4',    instagram: 'https://www.instagram.com/reel/DZ8qa7XOXb_/' },
  { title: 'Home',        poster: 'assets/posters/04-home.jpg',        video: 'assets/videos/04-home.mp4',        instagram: 'https://www.instagram.com/reel/DPg0evxDe4X/' },
  { title: 'Event Space', poster: 'assets/posters/05-event-space.jpg', video: 'assets/videos/05-event-space.mp4', instagram: 'https://www.instagram.com/reel/DLiPqy1yi_f/' },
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
  const touch = window.matchMedia('(hover: none)').matches;

  /* ---------- Balloon arrangements ---------- */
  const hero = document.querySelector('.hero');
  const heroSvg = document.getElementById('heroBalloons');
  Balloons.cascade(heroSvg, 600, 820, {
    seed: 31, steps: 20, scale: 1.12, sparkles: 16, oversizeEvery: 4, thickness: 1.25,
    points: [[0.66, 0.08], [1.05, 0.36], [0.02, 0.52], [0.52, 0.93]],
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

  /* ---------- Splash ---------- */
  const splash = document.getElementById('splash');
  if (root.classList.contains('has-splash')) {
    const arcSvg = document.getElementById('splashArc');
    Balloons.arc(arcSvg, 1000, 760);
    requestAnimationFrame(() => live(arcSvg));
    let done = false;
    const leave = () => {
      if (done) return; done = true;
      try { sessionStorage.setItem('jhi-splash', 'seen'); } catch (e) {}
      splash.classList.add('is-leaving');
      root.classList.add('splash-done');
      startPage();
      setTimeout(() => splash.remove(), 1200);
    };
    const timer = setTimeout(leave, reduce ? 1200 : 4300);
    document.getElementById('splashSkip').addEventListener('click', () => { clearTimeout(timer); leave(); });
    splash.addEventListener('click', (e) => { if (e.target === splash || e.target.closest('svg')) { clearTimeout(timer); leave(); } });
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape' || e.key === 'Enter') { clearTimeout(timer); leave(); document.removeEventListener('keydown', esc); } });
    // nav links work even mid-splash
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', () => { clearTimeout(timer); leave(); }));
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

  /* ---------- Our Creations ---------- */
  const panelsEl = document.getElementById('panels');
  if (touch) document.querySelector('.section-sub').textContent = 'Tap a panel to play.';
  const icons = {
    sound: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="1.6" fill="none"/></svg>',
    mute: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="1.6"/></svg>',
    close: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8"/></svg>',
  };

  const panels = CREATIONS.map((item, i) => {
    const p = document.createElement('div');
    p.className = 'panel';
    p.setAttribute('role', 'listitem');
    p.tabIndex = 0;
    p.setAttribute('aria-label', `${item.title} — play video`);
    p.innerHTML = `
      <img class="panel-media" src="${item.poster}" alt="" loading="lazy" decoding="async">
      <video playsinline muted loop poster="${item.poster}"></video>
      <div class="panel-shade"></div>
      <div class="panel-overlay"></div>
      <span class="panel-num">0${i + 1}</span>
      <div class="panel-label"><strong>${item.title}</strong><em>Play</em></div>
      <div class="panel-controls">
        <button type="button" data-act="sound" aria-label="Turn sound on">${icons.mute}</button>
        <button type="button" data-act="close" aria-label="Close video">${icons.close}</button>
      </div>
      <span class="panel-note">Video coming soon</span>`;
    panelsEl.appendChild(p);

    const video = p.querySelector('video');
    // Only wire the video if the file actually exists (keeps panels graceful before files are added).
    if (item.video) {
      video.addEventListener('loadedmetadata', () => p.classList.add('has-video'), { once: true });
      video.preload = 'metadata';
      video.src = item.video;
    }

    const activate = () => {
      if (p.classList.contains('is-active')) return;
      deactivateAll();
      panelsEl.classList.add('has-active');
      p.classList.add('is-active');
      p.setAttribute('aria-label', `${item.title} — now playing`);
      if (p.classList.contains('has-video')) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
      if (window.matchMedia('(max-width: 860px)').matches) {
        setTimeout(() => p.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', inline: 'center', block: 'nearest' }), 80);
      }
    };
    p.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (btn) {
        e.stopPropagation();
        if (btn.dataset.act === 'close') { deactivateAll(); return; }
        video.muted = !video.muted;
        btn.innerHTML = video.muted ? icons.mute : icons.sound;
        btn.setAttribute('aria-label', video.muted ? 'Turn sound on' : 'Mute');
        return;
      }
      if (p.classList.contains('is-active') && p.classList.contains('has-video')) {
        video.paused ? video.play() : video.pause();
        return;
      }
      activate();
    });
    p.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      if (e.key === 'Escape') deactivateAll();
    });
    return { p, video, item };
  });

  function deactivateAll() {
    panelsEl.classList.remove('has-active');
    panels.forEach(({ p, video, item }) => {
      if (!p.classList.contains('is-active')) return;
      p.classList.remove('is-active');
      p.setAttribute('aria-label', `${item.title} — play video`);
      video.pause(); video.muted = true;
      const sb = p.querySelector('[data-act="sound"]');
      sb.innerHTML = icons.mute; sb.setAttribute('aria-label', 'Turn sound on');
    });
  }
  document.addEventListener('click', (e) => { if (!e.target.closest('.panel')) deactivateAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') deactivateAll(); });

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

  document.getElementById('year').textContent = new Date().getFullYear();
})();
