'use client';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Pic from './Pic';
import { CARE } from '@/lib/data';
import { addTag, setTopic } from '@/lib/stay';
import { onSeen, still } from '@/lib/motion';
// The copper vessel used for Shirodhara, hanging above the cards.
const Vessel = () => <svg viewBox="0 0 120 92" aria-hidden="true"><defs><linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#7A3A1A" /><stop offset=".28" stopColor="#E09A63" /><stop offset=".5" stopColor="#B8652F" /><stop offset=".8" stopColor="#8A4420" /><stop offset="1" stopColor="#5C2A10" /></linearGradient></defs>
  <path d="M60 0v10M60 10 22 38M60 10l38 28" stroke="#5C2A10" strokeWidth="2.200" fill="none" /><ellipse cx="60" cy="38" rx="43" ry="7" fill="#5C2A10" /><path d="M17 38c0 26 18 40 37 44l2 8h8l2-8c19-4 37-18 37-44 0 4-19 7-43 7s-43-3-43-7Z" fill="url(#cu)" /><path d="M20 49c10 5 26 7 40 7s30-2 40-7" stroke="#F2C49B" strokeOpacity=".55" strokeWidth="1.800" fill="none" /></svg>;
export default function Wellness() {
  const box = useRef(null), vessel = useRef(null), busy = useRef(false), at = useRef(0), [flip, setFlip] = useState(null), [old, setOld] = useState(false);
  useEffect(() => { setOld(Date.now() >= Date.parse('2027-01-01T00:00:00+08:00')); }, []);
  const to = (i) => { const c = box.current.children[i + 1]; return c.offsetLeft + c.offsetWidth / 2 - vessel.current.offsetWidth / 2; };
  useEffect(() => { // oil runs down and fills each card; the photo is there once it settles
    const b = box.current, cards = [...b.querySelectorAll('.care')], oil = cards.map((c) => c.querySelector('.oil')), th = vessel.current.querySelector('.drip'); let tl;
    const park = () => { if (!busy.current) gsap.set(vessel.current, { x: to(at.current) }); }; const ro = new ResizeObserver(park); ro.observe(b); park();
    if (still()) { oil.forEach((o) => { o.style.display = 'none'; }); return () => ro.disconnect(); }
    const off = onSeen(b, () => {
      busy.current = true; tl = gsap.timeline({ onComplete: () => { busy.current = false; at.current = 2; } });
      cards.forEach((c, i) => {
        const s = .2 + i * .62, [fill, glow] = [c.querySelector('.oil b'), oil[i]];
        if (i) tl.to(vessel.current, { x: () => to(i), duration: .36, ease: 'power2.inOut' }, s - .34);
        tl.fromTo(th, { scaleY: 0, yPercent: 0 }, { scaleY: 1, duration: .16, ease: 'none' }, s).fromTo(fill, { yPercent: 104 }, { yPercent: 0, duration: .62, ease: 'power2.out' }, s + .1).to(th, { opacity: 0, duration: .1 }, s + .26).set(th, { scaleY: 0, opacity: 1 }, s + .27)
          .set(c.querySelector('.care-in'), { opacity: 1 }, s + .72).to(glow, { opacity: 0, duration: .75, ease: 'power1.inOut' }, s + .78).set(glow, { display: 'none' }, s + 1.55);
      });
    });
    gsap.set(cards.map((c) => c.querySelector('.care-in')), { opacity: 0 }); gsap.set(oil.map((o) => o.firstChild), { yPercent: 104 }); const safe = setInterval(() => { if (b.closest('section').dataset.seen && !busy.current) { gsap.set(cards.map((c) => c.querySelector('.care-in')), { opacity: 1 }); clearInterval(safe); } }, 2500);
    return () => { off(); ro.disconnect(); tl?.kill(); clearInterval(safe); };
  }, []);
  const visit = (i) => { if (busy.current || still() || at.current === i) return; at.current = i; const th = vessel.current.querySelector('.drip'); gsap.killTweensOf([vessel.current, th]); gsap.timeline().to(vessel.current, { x: to(i), duration: .45, ease: 'power3.out' }).fromTo(th, { scaleY: 0, opacity: 1 }, { scaleY: 1, duration: .16, ease: 'none' }).to(th, { opacity: 0, duration: .25 }).set(th, { scaleY: 0 }); };
  const book = (c) => { addTag(c.tag); setTopic('spa'); };
  return <section id="wellness" className="wellness" aria-labelledby="h-well">
    <div className="side"><h2 id="h-well" data-h>Warm oil, slow hands</h2>
      <p data-r>Montigo Wellness draws on Balinese and Ayurvedic traditions. Choose a classic Balinese massage, a herbal compress or hot stones, or lie back for Shirodhara, a thin stream of warm oil poured across the forehead. Give it an hour or an afternoon: one Ayurvedic ritual lasts three hours, and the full program is spread gently over three days of your stay.</p>
      <div className="row" data-r><a className="btn" href="#plan" onClick={() => setTopic('spa')}>Book a treatment</a></div></div>
    <div className="cares" ref={box}><div className="vessel" ref={vessel}><Vessel /><i className="drip" /></div>
      {CARE.map((c, i) => { const gone = old && c.december; return <article key={c.id} className={`care ${flip === c.id ? 'turned' : ''}`} onPointerEnter={(e) => { if (e.pointerType === 'mouse') { visit(i); setFlip(c.id); } }} onPointerLeave={(e) => e.pointerType === 'mouse' && setFlip(null)}>
        <div className="oil" aria-hidden="true"><b /></div>
        <div className="care-in">
          <div className="face front"><div className="face-pic"><Pic n={c.pic} alt={c.alt} pos={c.pos} sizes="(max-width: 1023px) 90vw, 60vh" /></div><button type="button" className="turn" aria-expanded={flip === c.id} onClick={(e) => { if (e.detail === 0 || matchMedia('(hover: none)').matches) { visit(i); setFlip(flip === c.id ? null : c.id); } }}><strong>{c.name}</strong><span>{gone ? 'Ask for current rituals' : c.line}</span></button></div>
          <div className="face back" inert={flip === c.id ? undefined : true}><div className="face-pic"><Pic n={c.back} alt={c.backAlt} sizes="(max-width: 1023px) 90vw, 24vw" /></div><div className="face-text"><h3>{c.name}</h3><p>{c.text}</p><ul>{(gone ? ['Ask for current rituals'] : c.facts).map((f) => <li key={f}>{f}</li>)}</ul><a className="btn" href="#plan" onClick={() => book(c)}>Book this</a></div>
            <button type="button" className="flipback" onClick={() => setFlip(null)}>Turn back</button></div>
        </div></article>; })}
    </div>
  </section>;
}
