'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Towel from './Towel';
import Dialog from './Dialog';
import { Stack } from './Pic';
import { VENUES } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { addTag, setTopic } from '@/lib/stay';
import { onSeen, still } from '@/lib/motion';
const dishes = VENUES.map((v) => ({ n: v.dish, alt: v.dishAlt })), rooms = VENUES.map((v) => ({ n: v.room, alt: v.roomAlt, pos: v.pos }));
export default function Dining() {
  const [id, setId] = useState('hinotori'), [up, setUp] = useState(false), [open, setOpen] = useState(false), stage = useRef(null), p = useRef({ v: 0 }), used = useRef(false), v = VENUES.find((x) => x.id === id);
  // 0 = looking down at the plate, 1 = looking up at the restaurant
  const place = () => {
    const s = stage.current; if (!s) return; const t = p.current.v, h = s.offsetHeight, y = (.17 + .55 * t) * h, [room, dish] = [s.querySelector('.room-wall'), s.querySelector('.table')];
    dish.style.transform = `translate3d(0,${y}px,0) rotateX(${10 + 61 * t}deg)`; room.style.transform = `translate3d(0,${y - h * .72}px,0) rotateX(${-70 * (1 - t)}deg)`; s.style.setProperty('--dim', (1 - t) * .5);
  };
  const look = (to, d = 1.1) => { setUp(to > .5); gsap.killTweensOf(p.current); if (still()) { p.current.v = to; place(); } else gsap.to(p.current, { v: to, duration: d, ease: 'power3.inOut', onUpdate: place }); };
  useEffect(() => {
    place(); let t; const ro = new ResizeObserver(place); ro.observe(stage.current); const state = p.current;
    const off = onSeen(stage.current, () => { if (!still()) t = setTimeout(() => !used.current && look(1, 1.5), 1900); }); // one look up, to show how it works
    return () => { ro.disconnect(); off(); clearTimeout(t); gsap.killTweensOf(state); };
  }, []);
  const drag = useRef(null), moved = useRef(false);
  const down = (e) => { if (e.pointerType === 'touch') return; used.current = true; moved.current = false; gsap.killTweensOf(p.current); drag.current = { y: e.clientY, v: p.current.v }; e.currentTarget.setPointerCapture(e.pointerId); };
  const move = (e) => { const d = drag.current; if (!d) return; if (Math.abs(e.clientY - d.y) > 4) moved.current = true; p.current.v = gsap.utils.clamp(0, 1, d.v + (d.y - e.clientY) / (stage.current.offsetHeight * .75)); place(); };
  const end = (e) => { const d = drag.current; drag.current = null; if (!d) return; if (!moved.current) return look(p.current.v > .5 ? 0 : 1); const g = p.current.v - d.v; look(g > .12 ? 1 : g < -.12 ? 0 : d.v > .5 ? 1 : 0, .7); };
  const tap = (e) => { if (e.nativeEvent.pointerType === 'touch') { used.current = true; look(up ? 0 : 1); } };
  const reserve = () => { addTag(v.tag); setTopic('table'); };
  return <section id="dining" className="dining" aria-labelledby="h-dining">
    <div className="side"><h2 id="h-dining" data-h>Look up from your plate</h2>
      <div className="swap" key={id} data-r><h3>{v.name}</h3><p>{v.text}</p><p className="facts">{v.facts.join(' · ')}</p></div>
      <div className="row" data-r><a className="btn" href="#plan" onClick={reserve}>{v.id === 'room' ? 'Pre-order dinner' : 'Reserve a table'}</a><button type="button" className="btn line" aria-haspopup="dialog" onClick={() => setOpen(true)}>All details</button></div></div>
    <Towel dir="u" className="look"><div className="stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClick={tap}>
      <div className="room-wall"><Stack list={rooms} now={v.room} sizes="(max-width: 1023px) 100vw, 70vw" /></div><div className="table"><Stack list={dishes} now={v.dish} sizes="(max-width: 1023px) 100vw, 70vw" /></div></div>
      <button type="button" className="btn glass look-btn" onClick={() => { used.current = true; look(up ? 0 : 1); }}>{up ? 'Back to the plate' : 'Look up'}</button></Towel>
    <ul className="venues" data-r>{VENUES.map((x) => <li key={x.id}><button type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)} {...onTouch(() => setId(x.id))}>{x.name}</button></li>)}</ul>
    <Dialog open={open} onClose={() => setOpen(false)} title={v.name}><dl className="menu">{v.more.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><a className="btn" href="#plan" onClick={() => { reserve(); setOpen(false); }}>Reserve a table</a></Dialog>
  </section>;
}
