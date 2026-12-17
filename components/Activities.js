'use client';
import { useEffect, useRef, useState } from 'react';
import Pic from './Pic';
import { PLAY } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { addTag, setTopic, useStay } from '@/lib/stay';
import { onSeen, still } from '@/lib/motion';
export default function Activities() {
  const [id, setId] = useState('batik'), [geo, setGeo] = useState(null), [done, setDone] = useState([]), cloth = useRef(null), canvas = useRef(null), pics = useRef(null), api = useRef(null), { tags } = useStay(), a = PLAY.find((x) => x.id === id), added = tags.includes(a.name);
  useEffect(() => {
    let dead = false, ro, off = () => {}, io; const go = () => import('@/lib/batik').then(({ createBatik, shape }) => {
      if (dead) return; const box = cloth.current, place = () => setGeo(shape(box.clientWidth, box.clientHeight)); ro = new ResizeObserver(place); ro.observe(box); place();
      const imgs = pics.current.querySelectorAll('img'); api.current = createBatik(canvas.current, PLAY.map((p) => p.dye), (i) => imgs[i], { onDyed: (i) => setDone((d) => (d.includes(i) ? d : [...d, i])) }); if (!api.current) return; box.classList.add('ready');
      off = onSeen(box, () => api.current?.dye(4, null, still()));
    }); io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); go(); } }, { rootMargin: '900px' }); io.observe(cloth.current);
    return () => { dead = true; io.disconnect(); off(); ro?.disconnect(); api.current?.destroy(); api.current = null; };
  }, []);
  const spot = useRef(null), pick = (i, at) => { if (PLAY[i].id === id && done.includes(i)) return; setId(PLAY[i].id); api.current?.dye(i, at, still()); };
  const where = (e) => { const r = cloth.current.getBoundingClientRect(); spot.current = { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const t = (i) => onTouch(() => pick(i, spot.current), 120);
  const keys = (e, i) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: 7, ArrowUp: 7 }[e.key]; if (d) { e.preventDefault(); cloth.current.querySelectorAll('.petal')[(i + d) % 8].focus(); } };
  return <section id="activities" className="activities" aria-labelledby="h-act">
    <div className="side"><h2 id="h-act" data-h>Color in your days</h2>
      <div className="swap" key={id} data-r role="status"><h3>{a.name}</h3><p>{a.text}</p></div>
      <div className="row" data-r><button type="button" className="btn" disabled={added} onClick={() => { addTag(a.name); setTopic('stay'); }}>{added ? 'Added to your stay' : 'Add to my stay'}</button>{tags.length > 0 && <a className="btn line" href="#plan">See your plan</a>}</div></div>
    <div className="cloth" ref={cloth} data-r><canvas ref={canvas} role="img" aria-label={`Batik cloth with a wax flower. The leaf shows ${a.alt.charAt(0).toLowerCase() + a.alt.slice(1)}`} />
      <div className="leaf-pics" ref={pics} aria-hidden="true">{PLAY.map((p) => <Pic key={p.id} n={p.n} alt="" sizes="(max-width: 1023px) 100vw, 40vw" />)}</div>
      {geo && <ul aria-label="Activities">{PLAY.map((p, i) => <li key={p.id}><button type="button" className={`petal ${done.includes(i) ? (p.dark ? 'dyed' : 'dyed light') : ''}`} aria-pressed={p.id === id} style={{ left: geo.petals[i].x, top: geo.petals[i].y, width: geo.L * .56, height: geo.L * .46 }}
        onPointerMove={(e) => { where(e); t(i).onPointerMove(e); }} onPointerLeave={t(i).onPointerLeave} onPointerDown={(e) => { where(e); t(i).onPointerDown(); }} onClick={(e) => pick(i, e.detail ? spot.current : null)} onKeyDown={(e) => keys(e, i)}><span>{p.name}</span></button></li>)}</ul>}
    </div>
  </section>;
}
