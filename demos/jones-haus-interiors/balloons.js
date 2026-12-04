/* Jones Haus Interiors — glossy balloon renderer
   Draws realistic, layered balloon arrangements as SVG (no images, no WebGL).
   Finishes: mirror gold, plum chrome, amethyst gloss, pearl, champagne pearl, translucent. */
(function () {
  const NS = 'http://www.w3.org/2000/svg';

  // Radial body gradients (objectBoundingBox, so one definition serves every balloon).
  const FINISHES = {
    gold: {
      chrome: true,
      stops: [[0, '#fffbea'], [0.08, '#fbebb8'], [0.26, '#e2bd6a'], [0.46, '#b38833'], [0.64, '#5e4113'], [0.8, '#3a2709'], [0.9, '#86652a'], [1, '#e9cd84']],
    },
    plum: {
      chrome: true,
      stops: [[0, '#f6ecff'], [0.09, '#cfb4e2'], [0.27, '#8a5ea6'], [0.47, '#55306a'], [0.67, '#2a1435'], [0.82, '#1b0c22'], [0.92, '#5e3d74'], [1, '#b293c9']],
    },
    amethyst: {
      stops: [[0, '#fbf6ff'], [0.12, '#dccbe8'], [0.36, '#a88fbb'], [0.62, '#7c6390'], [0.86, '#4f3c60'], [1, '#8e78a6']],
    },
    pearl: {
      iri: true,
      stops: [[0, '#ffffff'], [0.22, '#fdfaf4'], [0.5, '#efe7da'], [0.76, '#cfc3ad'], [0.92, '#b9ab93'], [1, '#f1eadf']],
    },
    champagne: {
      iri: true,
      stops: [[0, '#fffdf6'], [0.18, '#f4ead7'], [0.46, '#ddd0ba'], [0.74, '#b2a185'], [0.9, '#968567'], [1, '#e4d8c3']],
    },
    glass: {
      glass: true,
      stops: [[0, 'rgba(255,248,255,0.95)'], [0.18, 'rgba(214,190,230,0.62)'], [0.5, 'rgba(150,125,168,0.42)'], [0.8, 'rgba(90,60,112,0.55)'], [1, 'rgba(200,170,220,0.7)']],
    },
  };

  let uid = 0;

  function el(name, attrs, parent) {
    const node = document.createElementNS(NS, name);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(node);
    return node;
  }

  function buildDefs(svg) {
    const id = 'b' + (++uid);
    const defs = el('defs', {}, svg);
    for (const name in FINISHES) {
      const g = el('radialGradient', { id: `${id}-${name}`, cx: '0.44', cy: '0.4', r: '0.66', fx: '0.33', fy: '0.27' }, defs);
      FINISHES[name].stops.forEach(([o, c]) => el('stop', { offset: o, 'stop-color': c }, g));
    }
    // Mirror "horizon": the reflected room line that makes chrome read as chrome.
    const hz = el('linearGradient', { id: `${id}-horizon`, x1: '0', y1: '0', x2: '0.22', y2: '1' }, defs);
    [[0, '#fff', 0], [0.42, '#fff', 0.04], [0.5, '#000', 0.26], [0.57, '#fff', 0.16], [0.7, '#fff', 0], [1, '#fff', 0]].forEach(([o, c, a]) =>
      el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, hz));
    // Pearlescent sheen.
    const iri = el('linearGradient', { id: `${id}-iri`, x1: '0', y1: '0', x2: '1', y2: '1' }, defs);
    [[0, '#ffd9f1', 0.55], [0.35, '#e3ecff', 0.4], [0.62, '#fff2cf', 0.45], [1, '#e8d6ff', 0.5]].forEach(([o, c, a]) =>
      el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, iri));
    // Specular highlight.
    const hl = el('radialGradient', { id: `${id}-hl` }, defs);
    [[0, 1], [0.35, 0.75], [1, 0]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#fff', 'stop-opacity': a }, hl));
    // Soft contact shadow.
    const sh = el('radialGradient', { id: `${id}-sh` }, defs);
    [[0, 0.42], [0.6, 0.18], [1, 0]].forEach(([o, a]) => el('stop', { offset: o, 'stop-color': '#16081d', 'stop-opacity': a }, sh));
    // Edge bounce light (warm rim).
    const rim = el('radialGradient', { id: `${id}-rim`, cx: '0.5', cy: '0.5', r: '0.5' }, defs);
    [[0, '#fff', 0], [0.8, '#fff', 0], [0.93, '#ffe9b8', 0.28], [1, '#fff', 0]].forEach(([o, c, a]) =>
      el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, rim));
    return id;
  }

  function drawBalloon(parent, id, b) {
    const { x, y, r, finish } = b;
    const f = FINISHES[finish];
    const ry = r * 1.035;
    const g = el('g', { class: 'balloon', style: `--d:${(b.delay || 0).toFixed(3)}s;--fd:${(b.float || 0).toFixed(2)}s` }, parent);
    el('ellipse', { cx: x + r * 0.08, cy: y + r * 0.14, rx: r * 1.08, ry: ry * 1.08, fill: `url(#${id}-sh)` }, g);
    el('ellipse', { cx: x, cy: y, rx: r, ry, fill: `url(#${id}-${finish})` }, g);
    if (f.chrome) {
      el('ellipse', { cx: x, cy: y, rx: r, ry, fill: `url(#${id}-horizon)` }, g);
    }
    if (f.iri) {
      el('ellipse', { cx: x, cy: y, rx: r, ry, fill: `url(#${id}-iri)`, class: 'iri' }, g);
    }
    el('ellipse', { cx: x + r * 0.05, cy: y + r * 0.06, rx: r * 0.98, ry: ry * 0.98, fill: `url(#${id}-rim)` }, g);
    // Window highlight + sharp specular.
    const hx = x - r * 0.36, hy = y - r * 0.4;
    el('ellipse', {
      cx: hx, cy: hy, rx: r * 0.3, ry: r * 0.17, fill: `url(#${id}-hl)`,
      transform: `rotate(-38 ${hx} ${hy})`, opacity: f.glass ? 1 : 0.92,
    }, g);
    el('circle', { cx: x - r * 0.46, cy: y - r * 0.5, r: Math.max(0.8, r * 0.055), fill: '#fff', opacity: 0.95 }, g);
    // Secondary low reflection.
    const lx = x + r * 0.42, ly = y + r * 0.45;
    el('ellipse', {
      cx: lx, cy: ly, rx: r * 0.16, ry: r * 0.07, fill: '#fff', opacity: f.chrome ? 0.35 : 0.22,
      transform: `rotate(-40 ${lx} ${ly})`,
    }, g);
    return g;
  }

  function sparkle(parent, x, y, s, delay) {
    const p = `M${x} ${y - s} Q${x + s * 0.14} ${y - s * 0.14} ${x + s} ${y} Q${x + s * 0.14} ${y + s * 0.14} ${x} ${y + s} Q${x - s * 0.14} ${y + s * 0.14} ${x - s} ${y} Q${x - s * 0.14} ${y - s * 0.14} ${x} ${y - s}Z`;
    el('path', { d: p, class: 'sparkle', style: `--sd:${delay.toFixed(2)}s`, fill: '#fff8e1' }, parent);
  }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pick(rand, weights) {
    const total = Object.values(weights).reduce((s, w) => s + w, 0);
    let n = rand() * total;
    for (const k in weights) { n -= weights[k]; if (n <= 0) return k; }
    return Object.keys(weights)[0];
  }

  /* Place balloons along a centre line (array of {x,y,nx,ny,t}). Big ones first so
     small clusters sit in front, as in a real garland. */
  function garland(line, opts) {
    const rand = rng(opts.seed || 7);
    const out = [];
    const S = opts.scale || 1;
    const mainW = opts.mainWeights || { gold: 3, plum: 3, amethyst: 2, pearl: 2.4, champagne: 1.6, glass: 1 };
    const smallW = opts.smallWeights || { gold: 4, plum: 2, pearl: 2, champagne: 1.5 };
    line.forEach((p, i) => {
      const big = opts.oversizeEvery && i % opts.oversizeEvery === Math.floor(opts.oversizeEvery / 2);
      const r = (big ? 56 + rand() * 24 : 30 + rand() * 22) * S;
      const th = (opts.thickness || 1);
      const off = (rand() - 0.5) * 34 * S * th;
      const tx = -p.ny, ty = p.nx; // tangent
      out.push({ x: p.x + p.nx * off, y: p.y + p.ny * off, r, finish: big ? (rand() < 0.55 ? 'gold' : 'plum') : pick(rand, mainW), t: p.t, layer: 0 });
      // medium balloons either side of the line give the garland its body
      [-1, 1].forEach((side) => {
        if (side === 1 && rand() < 0.35) return;
        const rr = (18 + rand() * 16) * S;
        const d = (r * 0.78 + rr * 0.35) * th;
        const along = (rand() - 0.5) * r * 0.9;
        out.push({ x: p.x + p.nx * side * d + tx * along, y: p.y + p.ny * side * d + ty * along, r: rr, finish: pick(rand, mainW), t: p.t, layer: 1 });
      });
      // tiny clusters ("grapes") that give the organic, expensive look
      const groups = 1 + (rand() < 0.5 ? 1 : 0);
      for (let gI = 0; gI < groups; gI++) {
        const n = opts.clusterMin + Math.floor(rand() * (opts.clusterMax - opts.clusterMin + 1));
        const cang = rand() * Math.PI * 2;
        const cdist = r * (0.6 + rand() * 0.55) * th;
        const cx = p.x + Math.cos(cang) * cdist, cy = p.y + Math.sin(cang) * cdist;
        const cf = pick(rand, smallW);
        for (let k = 0; k < n; k++) {
          const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * 15 * S;
          out.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, r: (5.5 + rand() * 6.5) * S, finish: rand() < 0.8 ? cf : pick(rand, smallW), t: p.t, layer: 2 });
        }
      }
    });
    out.sort((a, b) => a.layer - b.layer || b.r - a.r);
    return out;
  }

  function render(svg, balloons, opts) {
    const id = buildDefs(svg);
    const wrap = el('g', { class: 'arrangement' }, svg);
    const rand = rng((opts && opts.seed) || 3);
    balloons.forEach((b) => {
      b.float = rand() * 4;
      drawBalloon(wrap, id, b);
    });
    const sparks = (opts && opts.sparkles) || 0;
    for (let i = 0; i < sparks; i++) {
      const b = balloons[Math.floor(rand() * balloons.length)];
      sparkle(wrap, b.x + (rand() - 0.5) * b.r, b.y - b.r * (0.4 + rand() * 0.5), 3 + rand() * 6, rand() * 5);
    }
    return wrap;
  }

  /* Rainbow-arc formation (formation only — colours stay in the Luxe Amethyst palette). */
  function arc(svg, W, H) {
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cx = W / 2, cy = H * 0.98, a = W * 0.4, b = H * 0.76;
    const line = [];
    const steps = 34;
    for (let i = 0; i <= steps; i++) {
      const t = Math.PI - (i / steps) * Math.PI;
      const x = cx + a * Math.cos(t), y = cy - b * Math.sin(t);
      // outward normal of the ellipse
      let nx = Math.cos(t) / a, ny = -Math.sin(t) / b;
      const len = Math.hypot(nx, ny); nx /= len; ny /= len;
      line.push({ x, y, nx, ny, t: i / steps });
    }
    const balloons = garland(line, { seed: 11, scale: W / 1000, clusterMin: 3, clusterMax: 6, oversizeEvery: 6, thickness: 1.05 });
    // grounded statement balloons at each foot of the arc
    const S = W / 1000;
    [[cx - a - 30 * S, cy - 40 * S, 70, 'gold'], [cx - a + 55 * S, cy - 10 * S, 46, 'plum'], [cx - a - 85 * S, cy - 5 * S, 34, 'pearl'],
     [cx + a + 30 * S, cy - 40 * S, 70, 'plum'], [cx + a - 55 * S, cy - 10 * S, 46, 'gold'], [cx + a + 85 * S, cy - 5 * S, 34, 'champagne']]
      .forEach(([x, y, r, f], i) => balloons.unshift({ x, y, r: r * S, finish: f, t: i < 3 ? 0 : 1, layer: -1 }));
    balloons.forEach((bl) => { bl.delay = (1 - Math.abs(bl.t - 0.5) * 2) * 1.15 + Math.random() * 0.15; });
    return render(svg, balloons, { seed: 5, sparkles: 22 });
  }

  /* Organic cascade (hero + corner accents). */
  function cascade(svg, W, H, opts) {
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const o = Object.assign({ seed: 21, steps: 16, sparkles: 12, scale: 1 }, opts);
    const pts = o.points;
    const line = [];
    for (let i = 0; i <= o.steps; i++) {
      const t = i / o.steps;
      // quadratic/cubic bezier through supplied control points
      const [p0, p1, p2, p3] = pts;
      const mt = 1 - t;
      const x = mt ** 3 * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t ** 3 * p3[0];
      const y = mt ** 3 * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t ** 3 * p3[1];
      const dx = 3 * mt * mt * (p1[0] - p0[0]) + 6 * mt * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
      const dy = 3 * mt * mt * (p1[1] - p0[1]) + 6 * mt * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
      const len = Math.hypot(dx, dy) || 1;
      line.push({ x: x * W, y: y * H, nx: -dy / len, ny: dx / len, t });
    }
    const balloons = garland(line, { seed: o.seed, scale: o.scale, clusterMin: 3, clusterMax: 7, oversizeEvery: o.oversizeEvery || 5, mainWeights: o.mainWeights, thickness: o.thickness || 1 });
    balloons.forEach((bl) => { bl.delay = bl.t * 0.9 + Math.random() * 0.2; });
    return render(svg, balloons, { seed: o.seed + 1, sparkles: o.sparkles });
  }

  window.Balloons = { arc, cascade };
})();
