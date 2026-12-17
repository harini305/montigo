'use client';
import { useEffect, useRef, useState } from 'react';
import Pic, { Stack } from './Pic';
import Towel from './Towel';
import Dialog from './Dialog';
import { AWARDS, PLACES } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { onSeen, still } from '@/lib/motion';
const firsts = Object.values(PLACES).map((p) => p[0]), seconds = Object.values(PLACES).map((p) => p[1]);
export default function Resort() {
  const [at, setAt] = useState('pools'), [open, setOpen] = useState(false), pool = useRef(null), canvas = useRef(null);
  useEffect(() => {
    if (still()) return; let dead = false, api; const ts = [];
    const off = onSeen(pool.current, () => import('@/lib/ripple').then(({ createRipple }) => !dead && createRipple(pool.current, canvas.current, pool.current.querySelector('img'))).then((a) => {
      api = a; if (dead) return a?.destroy(); if (a) [[.68, .44, 1.2, 900], [.32, .46, .8, 1500]].forEach(([x, y, s, d]) => ts.push(setTimeout(() => a.spot(x, y, s), d))); // two drops show that the water is alive
    }).catch(() => {}));
    return () => { dead = true; off(); ts.forEach(clearTimeout); api?.destroy(); };
  }, []);
  const word = (id, t) => <span role="button" tabIndex={0} className="word" aria-pressed={at === id} onClick={() => setAt(id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setAt(id); } }} {...onTouch(() => setAt(id))}>{t}</span>;
  return <section id="resort" className="resort" aria-labelledby="h-resort">
    <div className="side">
      <h2 id="h-resort" data-h>Three pools and a garden between them</h2>
      <h3 data-r>Five minutes on foot from Petitenget Beach</h3>
      <p data-r>Palm-lined paths join {word('pools', 'three swimming pools')}, low white buildings and gardens on Jalan Petitenget. Families have {word('kids', 'Tilo Kids Club')}, a 300 sqm space that is free for in‑house guests. Couples can choose {word('retreat', 'Montigo Retreat')}, a quieter corner with its own entrance, courtyard and pool. When you want to go out, the resort’s complimentary buggy runs to selected places around Seminyak on request.</p>
      <div className="row" data-r><button type="button" className="btn line" aria-haspopup="dialog" onClick={() => setOpen(true)}>See the 2026 awards</button></div>
      <div className="duo"><Towel dir="d"><Stack list={firsts} now={PLACES[at][0].n} sizes="(max-width: 1023px) 45vw, 18vw" /></Towel><Towel dir="u"><Stack list={seconds} now={PLACES[at][1].n} sizes="(max-width: 1023px) 45vw, 18vw" /></Towel></div>
    </div>
    <Towel dir="l" className="pool"><div className="water" ref={pool}><Pic n="pool" alt="The garden pool from above, with three blue parasols on the lawn" sizes="(max-width: 1023px) 100vw, max(66vw, 155vh)" /><canvas ref={canvas} aria-hidden="true" /></div></Towel>
    <Dialog open={open} onClose={() => setOpen(false)} title="2026 World Luxury Awards"><div className="awards">{AWARDS.map(([n, l]) => <div key={n}><h3>{n}</h3><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div></Dialog>
  </section>;
}
