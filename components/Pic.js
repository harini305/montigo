'use client';
import { useEffect, useRef, useState } from 'react';
import dims from '@/lib/img.json';
// AVIF in every size; WebP, the spare for older browsers, only in the middle sizes
const widths = (n, ext) => (ext === 'avif' ? dims[n].w : dims[n].w.filter((x) => x >= 700 && x <= 1700));
const set = (n, ext) => widths(n, ext).map((x) => `/img/${n}-${x}.${ext} ${x}w`).join(', ');
// tall = a second, upright crop for phones
export default function Pic({ n, tall, alt = '', sizes = '50vw', pos, eager, ...p }) {
  const { w, r } = dims[n], big = w[w.length - 1], t = tall && `${n}-tall`;
  return <picture>
    {t && <source media="(max-width: 760px)" type="image/avif" srcSet={set(t, 'avif')} sizes="100vw" />}
    {t && <source media="(max-width: 760px)" type="image/webp" srcSet={set(t, 'webp')} sizes="100vw" />}
    <source type="image/avif" srcSet={set(n, 'avif')} sizes={sizes} />
    <img src={`/img/${n}-${widths(n, 'webp').at(-1)}.webp`} srcSet={set(n, 'webp')} sizes={sizes} width={big} height={Math.round(big / r)} alt={alt} loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager === 'high' ? 'high' : undefined} decoding="async" draggable={false} style={pos ? { objectPosition: pos } : undefined} {...p} />
  </picture>;
}
// Photos on top of each other. The next one waits until it is decoded, then settles in over the last.
export function Stack({ list, now, sizes, className = '' }) {
  const box = useRef(null), [near, setNear] = useState(false), [on, setOn] = useState(now), [was, setWas] = useState(null);
  useEffect(() => { // photos that only show after a choice wait until the visitor is here
    const s = box.current.closest('section'), off = new AbortController(), go = () => { setNear(true); off.abort(); };
    for (const t of ['pointermove', 'pointerdown', 'focusin']) s.addEventListener(t, go, { signal: off.signal, passive: true });
    return () => off.abort();
  }, []);
  useEffect(() => {
    if (now === on) return; let ok = true; const img = box.current.querySelector(`[data-n="${now}"]`); if (!img) { setNear(true); return; }
    img.loading = 'eager'; img.decode().catch(() => {}).then(() => { if (ok) { setWas(on); setOn(now); } }); return () => { ok = false; };
  }, [now, on, near]);
  return <div className={`stack ${className}`} ref={box}>
    {list.map((l) => (l.n === on || l.n === was || l.n === now || near) && <Pic key={l.n} n={l.n} data-n={l.n} alt={l.n === on ? l.alt : ''} aria-hidden={l.n !== on} sizes={sizes} pos={l.pos} className={l.n === on ? 'on' : l.n === was ? 'was' : ''} />)}
  </div>;
}
