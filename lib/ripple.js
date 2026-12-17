// Pond ripple that stays inside the water: a mask keeps lawn, deck, leaves and the swimmer still. Draws only while rings are moving.
const MAX = 8, LIFE = 3;
const VERT = 'attribute vec2 p; varying vec2 v; void main() { v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }';
const FRAG = `precision highp float; varying vec2 v; uniform sampler2D uTex, uMask; uniform vec2 uCover; uniform float uAspect; uniform vec4 uRip[${MAX}]; uniform int uCount;
void main() {
  vec2 off = vec2(0.); float light = 0.;
  for (int i = 0; i < ${MAX}; i++) { if (i >= uCount) break; vec4 r = uRip[i]; vec2 d = v - r.xy; d.x *= uAspect; float l = length(d), t = r.z, k = l - t * .23;
    float w = sin(k * 95.) * exp(-(k * k) / (.0016 + t * .0042)) * r.w * exp(-t * 1.25) * smoothstep(0., .06, t); vec2 q = l > .0001 ? d / l : vec2(0.); q.x /= uAspect; off += q * w * .014; light += w; }
  vec2 a = (v - .5) * uCover + .5, b = (v + off - .5) * uCover + .5; float m = texture2D(uMask, a).r;
  b = mix(a, b, texture2D(uMask, b).r); vec3 c = texture2D(uTex, b).rgb; c += vec3(.55, .8, 1.) * max(light, 0.) * .3 + min(light, 0.) * .13;
  gl_FragColor = vec4(c * m, m);
}`;
export async function createRipple(host, canvas, img) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!gl) return null;
  const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null; gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'p'); const l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(p, n), U = { cover: u('uCover'), aspect: u('uAspect'), rip: u('uRip'), count: u('uCount') }; gl.uniform1i(u('uTex'), 0); gl.uniform1i(u('uMask'), 1);
  const load = async (url, unit) => { const b = await createImageBitmap(await (await fetch(url)).blob(), { imageOrientation: 'flipY' }); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, b);
    for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, x); const s = [b.width, b.height]; b.close(); return s; };
  await img.decode().catch(() => {}); const [iw, ih] = await load(img.currentSrc, 0); await load('/img/pool-mask.webp', 1);
  let rip = [], raf = 0, dead = false, box = null; const data = new Float32Array(MAX * 4);
  const size = () => { box = canvas.getBoundingClientRect(); const d = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(box.width * d), h = Math.round(box.height * d); if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); } };
  const frame = (now) => {
    raf = 0; const t = now / 1000; rip = rip.filter((r) => t - r.b < LIFE); if (dead || !rip.length) { canvas.style.opacity = 0; return; }
    const A = box.width / box.height, a = iw / ih; gl.uniform2f(U.cover, a > A ? A / a : 1, a > A ? 1 : a / A); gl.uniform1f(U.aspect, A); data.fill(0); rip.forEach((r, i) => data.set([r.x, r.y, Math.max(0, t - r.b), r.s], i * 4)); gl.uniform4fv(U.rip, data); gl.uniform1i(U.count, rip.length);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); canvas.style.opacity = 1; raf = requestAnimationFrame(frame);
  };
  const drop = (x, y, s) => { if (dead) return; size(); if (rip.length >= MAX) rip.shift(); rip.push({ x, y, b: performance.now() / 1000, s }); raf ||= requestAnimationFrame(frame); };
  const from = (e, s) => { const r = host.getBoundingClientRect(); drop((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height, s); };
  let lx = 0, ly = 0, lt = 0; const down = (e) => from(e, 1.15), move = (e) => { if (e.pointerType === 'touch' || performance.now() - lt < 130 || Math.hypot(e.clientX - lx, e.clientY - ly) < 34) return; lx = e.clientX; ly = e.clientY; lt = performance.now(); from(e, .5); };
  host.addEventListener('pointerdown', down, { passive: true }); host.addEventListener('pointermove', move, { passive: true });
  // the point of the photo (0..1 from the top left) on screen
  const spot = (px, py, s) => { size(); const A = box.width / box.height, a = iw / ih, cx = a > A ? A / a : 1, cy = a > A ? 1 : a / A; drop((px - .5) / cx + .5, (.5 - py) / cy + .5, s); };
  return { spot, destroy() { dead = true; cancelAnimationFrame(raf); host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move); gl.deleteProgram(p); } };
}
