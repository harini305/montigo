'use client';
// Towel unroll: the first time a visitor stops on a section, a striped towel rolls across each photo and leaves the picture behind,
// heading lines slide up from under it and the rest follows. Two seconds after a section comes into view it plays whatever happens.
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(useGSAP, ScrollTrigger);
const AXIS = { r: ['xPercent', -1], l: ['xPercent', 1], d: ['yPercent', -1], u: ['yPercent', 1] };

function lines(h) {
  const text = h.textContent, words = text.split(' ').map((w) => { const s = document.createElement('span'); s.textContent = w; return s; });
  h.textContent = ''; words.forEach((s, i) => h.append(...(i ? [' ', s] : [s])));
  const tops = words.map((s) => s.offsetTop), rows = [...new Set(tops)].map((t) => words.filter((_, k) => tops[k] === t).map((s) => s.textContent).join(' '));
  h.textContent = ''; h.setAttribute('aria-label', text);
  const inner = rows.map((r) => { const o = document.createElement('span'), i = document.createElement('span'); o.className = 'ln'; o.ariaHidden = 'true'; i.textContent = r; o.append(i); h.append(o); return i; });
  return [inner, () => { h.textContent = text; h.removeAttribute('aria-label'); }];
}

export default function Motion() {
  const ref = useRef(null);
  useGSAP((ctx, safe) => {
    const all = [...document.querySelectorAll('main > section:not(.hero)')], seen = (s) => { s.dataset.seen = '1'; s.dispatchEvent(new Event('seen')); };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { all.forEach(seen); return; }
    const jobs = new Map();
    all.forEach((s) => {
      const towels = [...s.querySelectorAll('.towel')], heads = [...s.querySelectorAll('[data-h]')], rest = [...s.querySelectorAll('[data-r]')];
      towels.forEach((t) => { const [k, d] = AXIS[t.dataset.dir]; gsap.set(t.querySelector('.tw-a'), { [k]: 100.5 * d }); gsap.set(t.querySelector('.tw-b'), { [k]: -100.5 * d }); });
      gsap.set([...heads, ...rest], { opacity: 0 });
      jobs.set(s, { towels, heads, rest });
    });
    const play = safe((s) => {
      const j = jobs.get(s); if (!j) return; jobs.delete(s); seen(s);
      const tl = gsap.timeline();
      j.towels.forEach((t, i) => {
        const [k, d] = AXIS[t.dataset.dir], at = i * .14, o = { [k]: 0, duration: 1.15, ease: 'power2.inOut' }, roll = t.querySelector('.roll'), x = k === 'xPercent', size = x ? t.offsetWidth : t.offsetHeight, w = roll[x ? 'offsetWidth' : 'offsetHeight'];
        const a = d < 0 ? -w : size, b = d < 0 ? size : -w, p = x ? 'x' : 'y';
        tl.set(roll, { visibility: 'visible' }, at).fromTo(roll, { [p]: a }, { [p]: b, duration: 1.15, ease: 'power2.inOut' }, at).to(roll.firstChild, { [p]: -d * 96, duration: 1.15, ease: 'power2.inOut' }, at)
          .to(t.querySelector('.tw-a'), o, at).to(t.querySelector('.tw-b'), o, at).set(roll, { visibility: 'hidden' }, at + 1.15);
      });
      j.heads.forEach((h) => { gsap.set(h, { opacity: 1 }); const [l, back] = lines(h); tl.fromTo(l, { yPercent: 108 }, { yPercent: 0, duration: .8, ease: 'power4.out', stagger: .09, onComplete: back }, .25); });
      if (j.rest.length) tl.fromTo(j.rest, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out', stagger: .055, clearProps: 'transform' }, .45);
    });
    // play when scrolling rests on a section, or at the latest 900ms after it fills a third of the screen
    const inView = new Map(); let idle;
    const ready = (s) => { const r = s.getBoundingClientRect(), v = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0); return v > Math.min(innerHeight, r.height) * .34; };
    const check = () => jobs.forEach((_, s) => { if (ready(s)) play(s); });
    const late = (s) => { clearTimeout(inView.get(s)); inView.set(s, setTimeout(() => { if (ready(s)) play(s); }, 900)); };
    all.forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 66%', end: 'bottom 34%', onToggle: (t) => t.isActive && late(s) }));
    const scroll = () => { clearTimeout(idle); idle = setTimeout(check, 90); }, now = (e) => { const s = e.target.closest?.('main > section'); if (s && jobs.has(s)) play(s); };
    addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', scroll); document.addEventListener('focusin', now); document.addEventListener('pointerdown', now);
    scroll();
    return () => { removeEventListener('scroll', scroll); removeEventListener('resize', scroll); document.removeEventListener('focusin', now); document.removeEventListener('pointerdown', now); clearTimeout(idle); inView.forEach(clearTimeout); all.forEach((s) => delete s.dataset.seen); };
  }, { scope: ref });
  return <span ref={ref} hidden />;
}
