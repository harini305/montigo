// Dye the batik: a wax-line flower on white cotton. Dye bleeds through a petal, stops at the wax, runs down the stem into the leaf and dries into that activity's photo.
// One 2D canvas. Everything that is settled lives on a second, hidden canvas, and nothing is drawn while no dye is moving.
const TAU = Math.PI * 2, clamp = (x) => Math.min(1, Math.max(0, x)), out = (x) => 1 - (1 - clamp(x)) ** 3, inout = (x) => { x = clamp(x); return x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2; };
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);

export function shape(w, h) { // all positions, shared with the petal buttons
  const tall = w < 620, L = tall ? Math.min(w * .475, h * .27) : Math.min(h * .455, w * .236), cx = tall ? w / 2 : L + w * .035, cy = tall ? L + 12 : h * .5;
  const leaf = tall ? { x: w * .03, y: cy + L + 30, w: w * .94, h: h - (cy + L) - 44 } : { x: cx + L + w * .02, y: h * .5 - Math.min(h * .445, (w * .47) * .46), w: w - (cx + L + w * .02) - w * .035, h: Math.min(h * .89, w * .47 * .92) };
  return { tall, L, cx, cy, leaf, petals: Array.from({ length: 8 }, (_, i) => { const a = -Math.PI / 2 + i * TAU / 8; return { a, x: cx + Math.cos(a) * L * .645, y: cy + Math.sin(a) * L * .645 }; }) };
}
const petal = (g, a, k = 1) => { // k < 1 draws an inner line
  const p = new Path2D(), c = Math.cos(a), s = Math.sin(a), m = .6, P = (x, y) => { x = m + (x - m) * k; y *= k; return [g.cx + (c * x - s * y) * g.L, g.cy + (s * x + c * y) * g.L]; };
  p.moveTo(...P(.2, 0)); p.bezierCurveTo(...P(.34, -.2), ...P(.62, -.345), ...P(.84, -.215)); p.bezierCurveTo(...P(.92, -.165), ...P(.955, -.07), ...P(1, 0)); p.bezierCurveTo(...P(.955, .07), ...P(.92, .165), ...P(.84, .215)); p.bezierCurveTo(...P(.62, .345), ...P(.34, .2), ...P(.2, 0)); p.closePath(); return p;
};
const leafPath = ({ leaf: l, tall }, k = 0) => {
  const p = new Path2D(), P = (x, y) => [l.x + k + x * (l.w - 2 * k), l.y + k + y * (l.h - 2 * k)];
  if (tall) { p.moveTo(...P(.5, 0)); p.bezierCurveTo(...P(.7, .05), ...P(.98, .12), ...P(.99, .46)); p.bezierCurveTo(...P(1, .8), ...P(.84, .95), ...P(.62, .985)); p.bezierCurveTo(...P(.4, 1.02), ...P(.02, .98), ...P(.01, .56)); p.bezierCurveTo(...P(0, .16), ...P(.3, .06), ...P(.5, 0)); }
  else { p.moveTo(...P(0, .93)); p.bezierCurveTo(...P(-.03, .6), ...P(-.04, .16), ...P(.16, .07)); p.bezierCurveTo(...P(.36, -.025), ...P(.78, .04), ...P(1, .0)); p.bezierCurveTo(...P(1.01, .3), ...P(1.05, .76), ...P(.87, .91)); p.bezierCurveTo(...P(.62, 1.06), ...P(.28, .99), ...P(0, .93)); }
  p.closePath(); return p;
};
const stemPts = (g) => { const { cx, cy, L, leaf: l, tall } = g; return tall ? [[cx + L * .2, cy + L * .42], [cx + L * .48, cy + L * .9], [cx + L * .1, cy + L * 1.04], [l.x + l.w * .5, l.y]] : [[cx + L * .16, cy + L * .4], [cx + L * .42, cy + L * 1.12], [cx + L * .98, cy + L * 1.06], [l.x, l.y + l.h * .93]]; };
const blob = (x, y, r, seed) => { const p = new Path2D(), n = 84; for (let i = 0; i <= n; i++) { const a = i / n * TAU, q = r * (1 + .085 * Math.sin(a * 3 + seed) + .05 * Math.sin(a * 7 + seed * 2.3) + .028 * Math.sin(a * 17 + seed * 5) + .02 * Math.sin(a * 31 + seed)); p.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } p.closePath(); return p; };

export function createBatik(canvas, colors, photo, { onDyed } = {}) {
  const ctx = canvas.getContext('2d'); if (!ctx) return null; const base = document.createElement('canvas'), bx = base.getContext('2d'), cloth = document.createElement('canvas'), mott = document.createElement('canvas');
  let g, W = 0, H = 0, D = 1, raf = 0, job = null, dead = false, leafPic = null; const dyed = new Map(), R = rnd(77);
  { mott.width = mott.height = 220; const m = mott.getContext('2d'); for (let i = 0; i < 260; i++) { const x = R() * 220, y = R() * 220, r = 8 + R() * 34, a = .02 + R() * .05, gr = m.createRadialGradient(x, y, 0, x, y, r), c = R() > .5 ? '255,255,255' : '10,10,40'; gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`); m.fillStyle = gr; for (const u of [-220, 0, 220]) for (const v of [-220, 0, 220]) { if (x + u + r < 0 || x + u - r > 220 || y + v + r < 0 || y + v - r > 220) continue; m.save(); m.translate(u, v); m.fillRect(x - r, y - r, r * 2, r * 2); m.restore(); } } }
  const weave = () => { const s = 4, c = document.createElement('canvas'); c.width = c.height = s * 8; const x = c.getContext('2d'), r = rnd(5); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? `rgba(120,96,60,${.03 + r() * .03})` : `rgba(255,255,255,${.25 + r() * .2})`; x.fillRect(i * s, j * s, s - ((i + j) % 2 ? 0 : 1), s - ((i + j) % 2 ? 1 : 0)); } return c; };
  const wax = (c, p, w) => { c.lineJoin = c.lineCap = 'round'; c.strokeStyle = 'rgba(176,122,52,.5)'; c.lineWidth = w + 1.6; c.stroke(p); c.strokeStyle = '#EBD5A4'; c.lineWidth = w; c.stroke(p); c.strokeStyle = 'rgba(255,248,226,.8)'; c.lineWidth = w * .34; c.stroke(p); };
  const stem = () => { const s = stemPts(g), p = new Path2D(); p.moveTo(...s[0]); p.bezierCurveTo(...s[1], ...s[2], ...s[3]); return p; };
  const paintCloth = () => {
    cloth.width = canvas.width; cloth.height = canvas.height; const c = cloth.getContext('2d'), r = rnd(31); c.scale(D, D); c.fillStyle = '#FFFDF8'; c.fillRect(0, 0, W, H);
    for (const [x, w, a] of [[.13, .07, .05], [.4, .1, .04], [.62, .06, .05], [.87, .09, .045]]) { const l = c.createLinearGradient(W * (x - w), 0, W * (x + w), H * .12); l.addColorStop(0, 'rgba(110,90,62,0)'); l.addColorStop(.5, `rgba(110,90,62,${a})`); l.addColorStop(1, 'rgba(110,90,62,0)'); c.fillStyle = l; c.fillRect(0, 0, W, H); }
    c.fillStyle = c.createPattern(weave(), 'repeat'); c.fillRect(0, 0, W, H);
    // wax ornaments that fill the cloth around the flower: tendrils, small leaves and dots
    const { cx, cy, L } = g, dot = (x, y, q) => { const p = new Path2D(); p.arc(x, y, q, 0, TAU); c.fillStyle = '#E6CD97'; c.fill(p); c.strokeStyle = 'rgba(176,122,52,.55)'; c.lineWidth = 1; c.stroke(p); };
    for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + (i + .5) * TAU / 8; for (let k = 0; k < 3; k++) dot(cx + Math.cos(a) * L * (.86 + k * .085), cy + Math.sin(a) * L * (.86 + k * .085), L * (.016 - k * .003)); }
    const curl = (x, y, q, a, f) => { const p = new Path2D(); for (let t = 0; t <= 1; t += .02) { const A = a + f * t * 4.4, d = q * (1 - t * .86); p.lineTo(x + Math.cos(A) * d, y + Math.sin(A) * d); } wax(c, p, 2.2); dot(x, y, q * .13); };
    const bud = (x, y, q, a) => { const p = new Path2D(), m = (u, v) => [x + (Math.cos(a) * u - Math.sin(a) * v) * q, y + (Math.sin(a) * u + Math.cos(a) * v) * q]; p.moveTo(...m(0, 0)); p.quadraticCurveTo(...m(.45, -.42), ...m(1, 0)); p.quadraticCurveTo(...m(.45, .42), ...m(0, 0)); p.moveTo(...m(.08, 0)); p.lineTo(...m(.8, 0)); wax(c, p, 2); };
    const q = L * .16, corners = g.tall ? [[q, q + 6, 0, 1], [W - q, q + 6, 3, -1]] : [[q * 1.15, q * 1.2, 0, 1], [cx + L + q * .2, q * 1.15, 3, -1], [q * 1.15, H - q * 1.2, 0, -1]];
    corners.forEach(([x, y, a, f]) => { curl(x, y, q, a, f); bud(x + q * (f > 0 ? 1.1 : .7) * (x > cx ? -1 : 1), y + (y < cy ? q * .9 : -q * .9), q * .85, (y < cy ? 1 : -1) * (x > cx ? 2.2 : .9)); });
    const s = stemPts(g); for (const [t, sd] of g.tall ? [] : [[.5, -1], [.74, -1]]) { const b = (i) => (1 - t) ** 3 * s[0][i] + 3 * (1 - t) ** 2 * t * s[1][i] + 3 * (1 - t) * t * t * s[2][i] + t ** 3 * s[3][i]; bud(b(0), b(1), L * .17, .15 + sd * 1.05); }
    for (let i = 0; i < (g.tall ? 10 : 26); i++) { const x = r() * W, y = r() * H; if (Math.hypot(x - cx, y - cy) > L * 1.12 && !(x > g.leaf.x - 14 && y > g.leaf.y - 14 && x < g.leaf.x + g.leaf.w + 14 && y < g.leaf.y + g.leaf.h + 14)) dot(x, y, 2.6); }
  };
  const fillDye = (c, p, col, a = .93) => { c.save(); c.clip(p); c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, W, H); c.globalAlpha = 1; c.fillStyle = c.createPattern(mott, 'repeat'); c.fillRect(0, 0, W, H); c.restore(); };
  const drawPhoto = (c, img) => { const l = g.leaf, s = Math.max(l.w / img.naturalWidth, l.h / img.naturalHeight), w = img.naturalWidth * s, h = img.naturalHeight * s; c.drawImage(img, l.x + (l.w - w) / 2, l.y + (l.h - h) / 2, w, h); };
  const lines = (c) => { // the wax always lies on top of the dye
    wax(c, stem(), g.tall ? 3 : 4); g.petals.forEach((p) => { c.save(); c.globalAlpha = .75; const v = new Path2D(), C = Math.cos(p.a), S = Math.sin(p.a), P = (x, y) => [g.cx + (C * x - S * y) * g.L, g.cy + (S * x + C * y) * g.L]; for (const y of [-.1, 0, .1]) { v.moveTo(...P(.27, y * .25)); v.quadraticCurveTo(...P(.34, y * .7), ...P(.4, y)); } wax(c, v, 1.5); c.restore(); wax(c, petal(g, p.a), g.tall ? 2.6 : 3.6); });
    const o = new Path2D(); o.arc(g.cx, g.cy, g.L * .185, 0, TAU); c.save(); c.shadowColor = 'transparent'; fillDye(c, o, '#E0A11B', dyed.size ? .95 : .28); c.restore(); wax(c, o, 3); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; const d = new Path2D(); d.arc(g.cx + Math.cos(a) * g.L * .115, g.cy + Math.sin(a) * g.L * .115, g.L * .02, 0, TAU); c.fillStyle = '#F7E9C4'; c.fill(d); } wax(c, leafPath(g), g.tall ? 3 : 4.6);
  };
  const settle = () => { // redraw everything that no longer moves
    base.width = canvas.width; base.height = canvas.height; bx.setTransform(1, 0, 0, 1, 0, 0); bx.drawImage(cloth, 0, 0); bx.setTransform(D, 0, 0, D, 0, 0);
    if (leafPic) { bx.save(); bx.lineCap = 'round'; bx.strokeStyle = leafPic.col; bx.globalAlpha = .9; bx.lineWidth = g.tall ? 9 : 13; bx.stroke(stem()); bx.restore(); }
    g.petals.forEach((p, i) => { if (dyed.has(i) && job?.i !== i) fillDye(bx, petal(g, p.a), colors[i]); });
    if (leafPic) { bx.save(); bx.clip(leafPath(g)); drawPhoto(bx, leafPic.img); bx.restore(); }
  };
  const show = () => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(base, 0, 0); ctx.setTransform(D, 0, 0, D, 0, 0); lines(ctx); };
  const wet = (c, p, col, x, y, r, seed) => { // a spreading stain: pale water ahead, dye behind, a dark edge where it dries
    c.save(); c.clip(p); c.globalAlpha = .26; c.fillStyle = col; c.fill(blob(x, y, r * 1.1, seed + 1)); c.globalAlpha = .93; const b = blob(x, y, r, seed); c.fill(b); c.globalAlpha = .4; c.strokeStyle = col; c.lineWidth = 7; c.stroke(b); c.clip(b); c.globalAlpha = 1; c.fillStyle = c.createPattern(mott, 'repeat'); c.fillRect(0, 0, W, H); c.restore();
  };
  const finish = () => { dyed.set(job.i, 1); leafPic = { img: job.img, col: colors[job.i] }; job = null; settle(); show(); };
  const frame = (now) => {
    raf = 0; if (dead || !job) return; const t = (now - job.t0) / 1000, { i, col, x, y, seed } = job, l = g.leaf, s = stemPts(g)[3]; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(base, 0, 0); ctx.setTransform(D, 0, 0, D, 0, 0);
    const a = out(t / .75), b = inout((t - .32) / .5), c = inout((t - .7) / .75), reach = Math.hypot(l.w, l.h) * 1.12;
    if (b > 0) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = g.tall ? 9 : 13; const q = stem(), n = g.L * 2.4; ctx.setLineDash([n * b, n * 2]); ctx.stroke(q); ctx.restore(); }
    wet(ctx, petal(g, g.petals[i].a), col, x, y, g.L * (.06 + 1.02 * a), seed);
    if (c > 0) wet(ctx, leafPath(g), col, s[0], s[1], reach * c, seed + 3);
    const d = job.img.complete && job.img.naturalWidth ? inout((t - Math.max(1.05, job.ready || 0)) / .85) : 0; if (d > 0) { ctx.save(); ctx.clip(leafPath(g)); ctx.clip(blob(s[0], s[1], reach * d, seed + 8)); drawPhoto(ctx, job.img); ctx.restore(); }
    lines(ctx); if (d >= 1) return finish(); raf = requestAnimationFrame(frame);
  };
  const size = () => {
    const r = canvas.getBoundingClientRect(); if (!r.width || (Math.round(r.width) === Math.round(W) && Math.round(r.height) === Math.round(H))) return; W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 1.5); canvas.width = Math.round(W * D); canvas.height = Math.round(H * D); g = shape(W, H); paintCloth(); settle(); show();
  };
  const ro = new ResizeObserver(size); ro.observe(canvas); size();
  return {
    async dye(i, at, fast) { // at: where the brush touched, in CSS pixels on the cloth
      const img = photo(i); img.loading = 'eager'; if (job) { dyed.set(job.i, 1); if (job.t0 + 1500 < performance.now()) leafPic = { img: job.img, col: colors[job.i] }; } const me = { i, img, col: colors[i], x: at?.x ?? g.petals[i].x, y: at?.y ?? g.petals[i].y, seed: i * 1.7 + .4, t0: performance.now() }; job = me; settle(); onDyed?.(i);
      const ok = img.decode().catch(() => {}); if (fast) { await ok; if (job === me && !dead) finish(); return; }
      ok.then(() => { me.ready = (performance.now() - me.t0) / 1000; }); raf ||= requestAnimationFrame(frame);
    },
    destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); },
  };
}
