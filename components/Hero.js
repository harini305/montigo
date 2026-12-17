'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { HERO } from '@/lib/data';
import { still } from '@/lib/motion';
import { setTopic } from '@/lib/stay';
const HOLD = 6500;
export default function Hero() {
  const box = useRef(null), canvas = useRef(null), api = useRef(null), [on, setOn] = useState(0), [rest, setRest] = useState(false), [plain, setPlain] = useState(false), [spots, setSpots] = useState(null), done = useRef(null), x = useRef(0);
  useEffect(() => { // the photos and the parasols come after the first screen is ready
    let dead = false, t; const go = () => { if (!dead) setRest(true); };
    const load = () => { t = setTimeout(go, 500); }; if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true });
    return () => { dead = true; clearTimeout(t); removeEventListener('load', load); };
  }, []);
  useEffect(() => {
    if (!rest) return; if (still()) { setPlain(true); return; }
    let dead = false, made, seen = true; const imgs = HERO.map((h) => box.current.querySelector(`[data-n="${h.n}"]`));
    const onMove = (s, busy) => { if (s) setSpots(s); box.current?.classList.toggle('moving', busy); };
    import('@/lib/parasols').then(({ createParasols }) => !dead && createParasols(canvas.current, imgs, { onMove, onDone: (n, fin) => { done.current = fin; setOn(n); } })).then((a) => { made = a; if (dead) return a?.destroy(); if (!a) { setPlain(true); return; } api.current = a; a.show(seen && !document.hidden); }).catch(() => !dead && setPlain(true));
    const see = () => made?.show(seen && !document.hidden), io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; see(); }); io.observe(box.current); document.addEventListener('visibilitychange', see);
    return () => { dead = true; io.disconnect(); document.removeEventListener('visibilitychange', see); made?.destroy(); api.current = null; };
  }, [rest]);
  useEffect(() => { // the new photo is on the page: the parasol may go
    if (!done.current) return; const f = done.current; done.current = null; const a = requestAnimationFrame(() => requestAnimationFrame(f)); return () => { cancelAnimationFrame(a); f(); };
  }, [on]);
  useEffect(() => {
    if (!rest || (plain && still())) return; let t; const next = () => { t = setTimeout(() => { if (!document.hidden && scrollY < innerHeight * .5) { if (api.current) api.current.open(api.current.next()); else if (plain) setOn((o) => (o + 1) % 4); } next(); }, HOLD); }; next(); return () => clearTimeout(t);
  }, [rest, plain, on]);
  const pick = (n) => (api.current ? api.current.open(n) : setOn(n)), list = spots || (plain ? [3, 2, 1].map((k, i) => ({ n: (on + k) % 4, i })) : []);
  return <section className={`hero ${plain ? 'plain' : ''}`} id="home" ref={box} aria-labelledby="h-home">
    <div className="hero-pics">{HERO.map((h, i) => (i === 0 || rest) && <Pic key={h.n} n={h.n} data-n={h.n} tall alt={i === on ? h.alt : ''} aria-hidden={i !== on} sizes="max(100vw, 155vh)" eager={i === 0 ? 'high' : true} className={i === on ? 'on' : ''} />)}</div>
    <canvas ref={canvas} aria-hidden="true" />
    <div className="hero-shade" />
    <div className="hero-text">
      <h1 id="h-home"><span className="up"><span>Your place by the</span></span> <span className="up"><span>pool in Seminyak</span></span></h1>
      <p>A five-star family resort on Jalan Petitenget, five minutes on foot from Petitenget Beach.</p>
      <div className="row"><a className="btn" href="#plan" onClick={() => setTopic('stay')}>Plan your stay</a><a className="btn glass" href="#rooms">See the rooms</a></div>
    </div>
    <div className="spots">{list.map((s, i) => <button key={s.n} type="button" className={`spot s${i}`} aria-label={`Show ${HERO[s.n].name}`} style={s.r ? { left: s.x, top: s.y, width: s.r * 2, height: s.r * 2 } : undefined} onClick={() => pick(s.n)}
      onPointerEnter={(e) => { x.current = e.clientX; }} onPointerMove={(e) => { const d = e.clientX - x.current; x.current = e.clientX; api.current?.spin(s.n, d * .09); }}>{plain && <Pic n={HERO[s.n].n} sizes="400px" />}</button>)}</div>
  </section>;
}
