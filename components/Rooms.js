'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Pic, { Stack } from './Pic';
import Towel from './Towel';
import Dialog from './Dialog';
import { COMMON, MAP, POOLS, ROOMS } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { addTag, setTopic } from '@/lib/stay';
import { onSeen, still } from '@/lib/motion';
const X0 = 430, Y0 = 590, u = (v) => `${v / 100}em`, SPOTS = new Set(ROOMS.map((r) => r.spot));
const all = ROOMS.flatMap((r) => r.pics);
// One building of the resort model: four walls and a roof in CSS 3D. Choosing it makes it grow.
function House({ b: [id, x1, y1, x2, y2, h, z = 0], on, go }) {
  const w = x2 - x1, d = y2 - y1, room = SPOTS.has(id), pick = room ? { onClick: go, ...onTouch(go) } : {};
  return <div className={`house ${room ? 'room' : ''} ${on ? 'on' : ''} ${z ? 'upper' : ''}`} data-spot={id} style={{ left: u(x1 - X0), top: u(y1 - Y0), width: u(w), height: u(d), '--h': u(h), '--z': u(z) }} {...pick}>
    <i className="roof" /><i className="wall south" /><i className="wall north" /><i className="wall east" /><i className="wall west" />
  </div>;
}
export default function Rooms() {
  const [id, setId] = useState('garden'), [shot, setShot] = useState(0), [open, setOpen] = useState(false), sec = useRef(null), thread = useRef(null);
  const r = ROOMS.find((x) => x.id === id), pick = (n) => { setId(n); setShot(0); };
  const draw = useCallback((fast) => { // the thread from the chosen building to the photo
    const s = sec.current, svg = thread.current, a = s?.querySelector('.house.on .roof'), b = s?.querySelector('.room-photo'); if (!a || !svg || getComputedStyle(svg).display === 'none') return;
    const o = s.getBoundingClientRect(), p = a.getBoundingClientRect(), q = b.getBoundingClientRect(), x1 = p.left + p.width / 2 - o.left, y1 = p.top + p.height / 2 - o.top, x2 = q.right - o.left, y2 = Math.min(q.bottom - 60, p.top + p.height / 2 + 90) - o.top, m = (x1 - x2) * .55;
    const path = svg.querySelector('path'); path.setAttribute('d', `M${x1} ${y1}C${x1 - m * .2} ${y1 + 70} ${x2 + m} ${y2 + 30} ${x2} ${y2}`); svg.querySelector('.k1').setAttribute('cx', x1); svg.querySelector('.k1').setAttribute('cy', y1); svg.querySelector('.k2').setAttribute('cx', x2); svg.querySelector('.k2').setAttribute('cy', y2);
    svg.classList.add('set'); if (!fast && !still()) path.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 650, easing: 'cubic-bezier(.77,0,.175,1)' });
  }, []);
  useEffect(() => { // wait for the building to finish growing before tying the thread
    let t, ok = false; const off = onSeen(sec.current, () => { ok = true; t = setTimeout(draw, 1500); }); if (sec.current.dataset.seen) { thread.current.classList.remove('set'); t = setTimeout(draw, 380); }
    const size = () => ok && draw(true); addEventListener('resize', size); return () => { off(); clearTimeout(t); removeEventListener('resize', size); };
  }, [id, draw]);
  const ask = () => { addTag(r.name); setTopic('stay'); };
  return <section id="rooms" className="rooms" ref={sec} aria-labelledby="h-rooms">
    <div className="room-pick"><h2 id="h-rooms" data-h>Find your room</h2>
      <ul data-r>{ROOMS.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === id} onClick={() => pick(x.id)} {...onTouch(() => pick(x.id))}><span>{x.name}</span></button></li>)}</ul></div>
    <div className="room-show"><Towel dir="r" className="room-photo"><Stack list={all} now={r.pics[shot].n} sizes="(max-width: 1023px) 100vw, 50vw" /></Towel>
      <div className="thumbs" data-r>{r.pics.map((p, i) => <button key={p.n} type="button" aria-label={p.alt} aria-pressed={i === shot} onClick={() => setShot(i)} {...onTouch(() => setShot(i))}><Pic n={p.n} sizes="200px" /></button>)}</div></div>
    <div className="room-side">
      <div className="model" data-r aria-hidden="true"><div className="ground"><i className="lawn" /><i className="lane" />{POOLS.map(([a, b, c, d]) => <i key={a} className="pond" style={{ left: u(a - X0), top: u(b - Y0), width: u(c - a), height: u(d - b) }} />)}
        {MAP.map((b, i) => <House key={i} b={b} on={b[0] === r.spot} go={() => pick(b[0] === 'poolside' ? (id === 'deluxe' ? 'premier' : 'deluxe') : b[0])} />)}</div></div>
      <div className="room-text" data-r><h3>{r.name}</h3><p>{r.text}</p><p className="facts">{r.size} sqm · {r.bed} · {r.bath}</p>
        <div className="row"><a className="btn" href="#plan" onClick={ask}>Ask about this room</a><button type="button" className="btn line" aria-haspopup="dialog" onClick={() => setOpen(true)}>All details</button></div></div>
    </div>
    <svg className="thread" ref={thread} aria-hidden="true"><path pathLength="1" /><circle className="k1" r="5" /><circle className="k2" r="5" /></svg>
    <p className="sr" role="status">{r.name}, {r.where}</p>
    <Dialog open={open} onClose={() => setOpen(false)} title={r.name}><div className="more"><Pic n={r.pics[1].n} alt={r.pics[1].alt} sizes="460px" /><ul>{[`${r.size} sqm`, r.where, `${r.bed}${r.bed.includes('rooms') ? '' : ' bed'}`, r.bath, ...r.extra, ...COMMON].map((x) => <li key={x}>{x}</li>)}</ul></div><a className="btn" href="#plan" onClick={() => { ask(); setOpen(false); }}>Ask about this room</a></Dialog>
  </section>;
}
