// Three lit, eight-panel parasols in plain WebGL2. Each one carries a coming photo; the chosen one swings to the viewer and opens until it fills the screen.
import gsap from 'gsap';
const TAU = Math.PI * 2, GAP = Math.PI / 4;
const VS = `#version 300 es
precision highp float;
in vec3 a; // t across the panel, r from the top to the rim, panel number
uniform vec2 uRes, uPos, uTilt; uniform float uR, uO, uF, uSpin;
out vec3 vN; out vec2 vQ; out vec2 vT; out float vZ;
const float G = 0.7853981634;
vec3 P(float t, float r) {
  float phi = (t - .5) * G, rr = min(r, 1.), over = max(r - 1., 0.), mid = 1. - pow(abs(2. * t - 1.), 2.);
  float chord = cos(G * .5) / cos(phi), A = mix(.16, 1.16, uO); A = mix(A, 1.5707963, uF);
  float rad = rr * mix(sin(A), 1., uF) * chord * (1. - mid * .72 * (1. - uO) * smoothstep(0., .5, rr));
  float z = -cos(A) * rr * mix(1.05, 1., uO) - (1. - uF) * uO * .2 * rr * rr * rr - mid * .05 * rr * (1. - uF) - over * 1.5 * (1. - uF);
  rad += over * uF;
  float c = a.z * G + phi;
  return vec3(cos(c) * rad, sin(c) * rad, z + .34 * (1. - uF));
}
vec3 T(vec3 p) {
  float c = cos(uSpin), s = sin(uSpin); p = vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z);
  c = cos(uTilt.x); s = sin(uTilt.x); p = vec3(p.x, c * p.y - s * p.z, s * p.y + c * p.z);
  c = cos(uTilt.y); s = sin(uTilt.y); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
}
void main() {
  float e = .02, t = a.x, r = max(a.y, .012);
  vec3 p = T(P(t, a.y)), n = cross(T(P(t + e, r)) - T(P(t - e, r)), T(P(t, r + e * .5)) - T(P(t, r - e * .5)));
  vN = -normalize(n);
  float phi = (t - .5) * G, q = min(r, 1.) * cos(G * .5) / cos(phi), c = a.z * G + phi;
  vQ = vec2(cos(c), sin(c)) * q; vT = a.xy; vZ = p.z;
  vec2 px = uPos + p.xy * uR / (1. - p.z * .24);
  gl_Position = vec4(px / uRes * 2. - 1., -p.z * .3, 1.);
}`;
const FS = `#version 300 es
precision highp float;
in vec3 vN; in vec2 vQ; in vec2 vT; in float vZ;
uniform sampler2D uTex; uniform vec2 uK; uniform float uF, uR; out vec4 o;
void main() {
  vec3 c = texture(uTex, .5 + vQ * uK).rgb, n = normalize(vN);
  float back = gl_FrontFacing ? 0. : 1., d = max(dot(n, normalize(vec3(-.42, .58, .72))), 0.);
  float on = 1. - uF, seam = min(vT.x, 1. - vT.x) * vT.y * uR * .7;
  float hem = smoothstep(.875, .885, vT.y), pipe = hem * (1. - smoothstep(.905, .915, vT.y));
  c = mix(c, vec3(0., .447, .69), hem * .96); c = mix(c, vec3(.96, .98, .99), pipe);
  float lit = .46 + .78 * d; c *= mix(1., lit, on);
  c += on * .12 * pow(d, 14.);
  c *= 1. - on * .38 * (1. - smoothstep(.4, 2.2, seam));
  float knob = 1. - smoothstep(.035, .05, vT.y); c = mix(c, vec3(.95, .93, .86) * lit, knob * on);
  c = mix(c, c * .42, back * on);
  o = vec4(c, 1.);
}`;
const VS2 = `#version 300 es
in vec2 p; uniform vec2 uRes, uPos; uniform float uR; out vec2 v; void main() { v = p * 1.35; gl_Position = vec4((uPos + v * uR) / uRes * 2. - 1., 0., 1.); }`;
const FS2 = `#version 300 es
precision highp float; in vec2 v; uniform float uA, uSpin; out vec4 o;
void main() { float r = length(v), a = mod(atan(v.y, v.x) - uSpin, .7853981634) - .3926990817; r /= .9239 / cos(a); float s = uA * (1. - smoothstep(.72, 1.2, r)); o = vec4(vec3(.03, .05, .08) * s, s); }`;

function program(gl, vs, fs) {
  const p = gl.createProgram(), sh = [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].map(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); return x; });
  gl.linkProgram(p); let u;
  return { p, done: () => gl.getExtension('KHR_parallel_shader_compile') ? gl.getProgramParameter(p, 0x91B1) : true,
    get u() { if (u) return u; if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(sh.map((x) => gl.getShaderInfoLog(x)).join()); u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return u; } };
}
const bitmap = async (img) => createImageBitmap(await (await fetch(img.currentSrc)).blob(), { imageOrientation: 'flipY' });
const ease = gsap.parseEase('power3.inOut'), mix = (a, b, t) => a + (b - a) * t, step = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };

// Where the three hang, as in the logo: small, medium, large. Returned in CSS pixels from the top left.
export function slots(w, h) {
  if (w <= 760) return [[.15, .225, .082], [.40, .275, .128], [.745, .31, .2]].map(([x, y, r]) => ({ x: x * w, y: y * h, r: r * w }));
  const u = Math.min(h, w * .62), x = w * (w < 1100 ? .83 : .8);
  return [[-.12, .205, .078], [.05, .415, .134], [-.045, .745, .212]].map(([dx, y, r]) => ({ x: x + dx * u, y: h * y, r: r * u }));
}

export async function createParasols(canvas, imgs, { onMove, onDone }) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return null;
  let dead = false, raf = 0, W = 1, H = 1, dpr = 1, last = 0, busy = false, shown = true, turn = 0;
  const A = program(gl, VS, FS), B = program(gl, VS2, FS2);
  while (!A.done() || !B.done()) { await new Promise((r) => setTimeout(r, 30)); if (dead) return null; }
  A.u; B.u;
  // mesh: 8 panels, 10 steps across, 18 from top to rim
  const N = 10, M = 19, v = [], ix = []; for (let g = 0; g < 8; g++) { const b = v.length / 3; for (let j = 0; j <= M; j++) for (let i = 0; i <= N; i++) v.push(i / N, j === M ? 1.07 : j / (M - 1), g); for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) { const k = b + j * (N + 1) + i; ix.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2); } }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  const la = gl.getAttribLocation(A.p, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 3, gl.FLOAT, false, 0, 0);
  const quad = gl.createVertexArray(); gl.bindVertexArray(quad); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); const lp = gl.getAttribLocation(B.p, 'p'); gl.enableVertexAttribArray(lp); gl.vertexAttribPointer(lp, 2, gl.FLOAT, false, 0, 0);
  const tex = [];
  for (const img of imgs) { // one at a time, so no frame carries two photos
    img.loading = 'eager'; await img.decode().catch(() => {}); const b = await bitmap(img); if (dead) return null; const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, b); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x);
    tex.push({ t, w: b.width, h: b.height }); b.close(); await new Promise((r) => setTimeout(r, 40));
  }
  // s: place in the row (2 = large, 1 = medium, 0 = small); o: open; e: how far it has opened onto the screen
  const make = (n, s) => ({ n, s, o: 0, e: 0, spin: (n - 2) * .3, vel: 0, grow: 1, spinA: 0, spinB: 0, dir: 1, arc: 0, tilt: 0, seed: n * 2.1 });
  let set = [make(3, 0), make(2, 1), make(1, 2)], current = 0;
  const size = () => { const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(3.2e6 / (W * H))); canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); gl.viewport(0, 0, canvas.width, canvas.height); tell(); };
  const at = (s) => { const l = slots(W, H), i = Math.min(1, Math.floor(s)), f = s - i, a = l[i], b = l[i + 1]; return { x: mix(a.x, b.x, f), y: mix(a.y, b.y, f), r: mix(a.r, b.r, f) }; };
  const tell = () => onMove(set.map((p) => ({ n: p.n, ...at(p.s) })), busy);
  const draw = (p, now) => {
    const k = at(p.s), e = ease(p.e), f = step(.34, 1, e), swing = Math.sin(Math.PI * e), R1 = Math.hypot(W, H) / 2 / (.87 * Math.cos(GAP / 2)) * 1.02, r = k.r * p.grow * Math.pow(R1 / k.r, e);
    const x = mix(k.x, W / 2, e) + swing * p.arc * W * .1, y = mix(k.y, H / 2, e) - swing * Math.abs(p.arc) * H * .07, t = now / 1000;
    const tx = (-.5 + Math.sin(t * .7 + p.seed) * .07) * (1 - e) + swing * -.35, ty = (-.2 + Math.cos(t * .55 + p.seed) * .08) * (1 - e) + swing * p.tilt;
    const spin = p.e > 0 ? mix(p.spinA, p.spinB, e) : p.spin, T = tex[p.n], cover = Math.max(W / T.w, H / T.h), as = T.w / T.h, k0 = [as > 1 ? .5 / as : .5, as > 1 ? .5 : .5 * as];
    const K = [mix(k0[0], r / (T.w * cover), f), mix(k0[1], r / (T.h * cover), f)], o = p.o * (1 - .34 * Math.sin(Math.PI * Math.min(1, e / .42)) * (e < .42 ? 1 : 0));
    if (f < 1) { gl.useProgram(B.p); gl.bindVertexArray(quad); gl.disable(gl.DEPTH_TEST); gl.uniform2f(B.u.uRes, W, H); gl.uniform2f(B.u.uPos, x + r * .3, H - y - r * .42); gl.uniform1f(B.u.uR, r * mix(.35, 1, o)); gl.uniform1f(B.u.uA, .46 * (1 - f) * Math.min(1, p.o * 1.4)); gl.uniform1f(B.u.uSpin, spin); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.useProgram(A.p); gl.bindVertexArray(vao); gl.enable(gl.DEPTH_TEST); gl.clear(gl.DEPTH_BUFFER_BIT); gl.bindTexture(gl.TEXTURE_2D, T.t);
    gl.uniform2f(A.u.uRes, W, H); gl.uniform2f(A.u.uPos, x, H - y); gl.uniform2f(A.u.uTilt, tx, ty); gl.uniform1f(A.u.uR, r); gl.uniform1f(A.u.uO, o); gl.uniform1f(A.u.uF, f); gl.uniform1f(A.u.uSpin, spin); gl.uniform2f(A.u.uK, K[0], K[1]);
    gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0);
  };
  const frame = (now) => {
    raf = 0; if (dead || !shown) return; const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const p of set) { const home = Math.round(p.spin / TAU) * TAU + Math.sin(now / 2600 + p.seed) * .3; p.vel += (home - p.spin) * 1.6 * dt; p.vel *= Math.exp(-dt * 1.5); p.spin += p.vel * dt; }
    [...set].sort((a, b) => a.e - b.e || a.s - b.s).forEach((p) => p.o > .01 && draw(p, now));
    raf = requestAnimationFrame(frame);
  };
  const ro = new ResizeObserver(size); ro.observe(canvas); size();
  const start = () => { if (!raf && shown && !dead) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const tws = new Set(), tween = (...a) => { const t = gsap.to(...a); tws.add(t); return t; };
  set.forEach((p, i) => { p.grow = .7; tween(p, { o: 1, grow: 1, duration: 1.1, delay: .15 + i * .16, ease: 'back.out(1.5)' }); }); start();
  return {
    get busy() { return busy; }, next: () => set.find((p) => p.s === 2)?.n,
    spin(n, v) { const p = set.find((q) => q.n === n); if (p && !p.e) p.vel = Math.max(-7, Math.min(7, p.vel + v)); },
    open(n) {
      const p = set.find((q) => q.n === n); if (!p || busy || !shown) return false; busy = true; turn++; const old = current, from = p.s;
      p.dir = turn % 2 ? 1 : -1; p.arc = [-.9, .7, -.35, 1.1][turn % 4]; p.tilt = [.55, -.5, .8, -.25][turn % 4]; p.spinA = p.spin % TAU; p.spinB = Math.round((p.spinA + p.dir * (2.4 + (turn % 3) * .9)) / TAU) * TAU; if (Math.abs(p.spinB - p.spinA) < 1.2) p.spinB += p.dir * TAU;
      tween(p, { e: 1, duration: 1.9, ease: 'none', onComplete() { current = n; onDone(n, () => { set = set.filter((q) => q !== p); busy = false; tell(); }); } });
      set.filter((q) => q !== p && q.s < from).forEach((q) => tween(q, { s: q.s + 1, duration: 1.15, delay: .45, ease: 'power3.inOut' }));
      const fresh = { ...make(old, 0), grow: .7 }; set.push(fresh); tween(fresh, { o: 1, grow: 1, duration: .8, delay: 1.05, ease: 'back.out(1.5)' }); onMove(null, true); return true;
    },
    show(v) { shown = v; if (v) start(); else { cancelAnimationFrame(raf); raf = 0; } },
    destroy() { dead = true; cancelAnimationFrame(raf); ro.disconnect(); tws.forEach((t) => t.kill()); tex.forEach((t) => gl.deleteTexture(t.t)); gl.deleteProgram(A.p); gl.deleteProgram(B.p); },
  };
}
