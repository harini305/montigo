'use client';
import { useEffect, useRef, useState } from 'react';
import { Stack } from './Pic';
import Towel from './Towel';
import Dialog from './Dialog';
import { ADDRESS, CARE, MAIL, OFFERS, PHONE, TOPICS, VENUES, WA } from '@/lib/data';
import { onTouch } from '@/lib/touch';
import { addTag, dropTag, setTopic, useStay } from '@/lib/stay';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Makassar' }).format(new Date());
const nice = (d) => new Date(`${d}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
const FIELDS = {
  stay: [['from', 'Arrive', 'date', 1], ['to', 'Leave', 'date', 1], ['adults', 'Adults', 'number', 1], ['kids', 'Children', 'number']],
  events: [['kind', 'Occasion', ['Wedding', 'Business meeting', 'Team building', 'Occasion dining', 'Group dining', 'Poolside party'], 1], ['from', 'Date', 'date', 1], ['adults', 'Guests', 'number', 1]],
  table: [['venue', 'Where', VENUES.map((v) => v.name), 1], ['from', 'Date', 'date', 1], ['time', 'Time', 'time', 1], ['adults', 'Guests', 'number', 1]],
  spa: [['care', 'Treatment', [...CARE.map((c) => c.name), 'Balinese massage', 'Herbal compress', 'Hot stone massage', '3-hour Ayurvedic ritual', '3-day Ayurvedic program', 'Help me choose'], 1], ['from', 'Date', 'date', 1], ['time', 'Time', 'time', 1], ['adults', 'Guests', 'number', 1]],
  transfer: [['from', 'Date', 'date', 1], ['time', 'Lands at', 'time', 1], ['flight', 'Flight number', 'text', 1], ['adults', 'Passengers', 'number', 1]],
};
const BLANK = { name: '', contact: '', note: '', from: '', to: '', adults: '2', kids: '0', time: '', kind: 'Wedding', venue: 'TADDS', care: 'Couple massage', flight: '' };
export default function Plan() {
  const { topic, tags } = useStay(), T = TOPICS.find((t) => t.id === topic), form = useRef(null);
  const [f, setF] = useState(BLANK), [err, setErr] = useState({}), [said, setSaid] = useState(''), [day, setDay] = useState(''), [offer, setOffer] = useState('advance'), [dlg, setDlg] = useState('');
  useEffect(() => { setDay(today()); }, []);
  const offers = OFFERS.filter((o) => !o.until || !day || o.until >= day), O = offers.find((o) => o.id === offer) || offers[0];
  useEffect(() => { // the last table or treatment picked elsewhere fills in the form
    const v = [...tags].reverse().map((t) => VENUES.find((x) => x.tag === t)).find(Boolean), c = [...tags].reverse().map((t) => CARE.find((x) => x.tag === t)).find(Boolean); setF((o) => ({ ...o, ...(v && { venue: v.name }), ...(c && { care: c.name }) }));
  }, [tags]);
  const put = (k) => (e) => { const v = e.target.value; setF((o) => ({ ...o, [k]: v })); setErr((o) => ({ ...o, [k]: '' })); setSaid(''); };
  const pick = (id) => { setTopic(id); setErr({}); setSaid(''); };
  const send = (e) => {
    e.preventDefault(); const bad = {}; if (!f.name.trim()) bad.name = 'Please add your name'; if (!f.contact.trim()) bad.contact = 'Please add an email or phone number';
    FIELDS[topic].forEach(([k, , t, must]) => { if (must && !String(f[k]).trim()) bad[k] = { date: 'Choose a date', time: 'Add a time' }[t] || 'Please fill in'; }); if (f.from && f.from < day) bad.from = 'Please choose a coming date'; if (topic === 'stay' && f.from && f.to && f.to <= f.from) bad.to = 'Leave after you arrive';
    setErr(bad); const first = Object.keys(bad)[0]; if (first) { form.current.querySelector(`[name="${first}"]`)?.focus(); return; }
    const L = ['Hello Montigo Resorts Seminyak,', '', `I'd like to ask about: ${T.name.toLowerCase()}`, ...FIELDS[topic].filter(([k]) => f[k] && !(k === 'kids' && f.kids === '0')).map(([k, l, t]) => `${l}: ${t === 'date' ? nice(f[k]) : f[k]}`)];
    if (tags.length) L.push('', 'My stay so far:', ...tags.map((t) => `- ${t}`)); if (f.note.trim()) L.push('', f.note.trim()); L.push('', f.name.trim(), f.contact.trim()); const body = encodeURIComponent(L.join('\n'));
    if (T.way === 'mail') { location.href = `mailto:${MAIL}?subject=${encodeURIComponent(`${T.name}: ${f.name.trim()}`)}&body=${body}`; setSaid('Your email app should open with the message written. Press send there to finish.'); }
    else { window.open(`https://wa.me/${WA[T.way]}?text=${body}`, '_blank', 'noopener'); setSaid('WhatsApp should open with the message written. Press send there to finish.'); }
  };
  const E = ({ k }) => (err[k] ? <em id={`e-${k}`}>{err[k]}</em> : null), aria = (k) => ({ 'aria-invalid': err[k] ? true : undefined, 'aria-describedby': err[k] ? `e-${k}` : undefined });
  return <section id="plan" className="plan" aria-labelledby="h-plan">
    <div className="plan-info"><h2 id="h-plan" data-h>Plan your stay</h2>
      <ul className="topics" data-r>{TOPICS.map((t) => <li key={t.id}><button type="button" aria-pressed={t.id === topic} onClick={() => pick(t.id)} {...onTouch(() => pick(t.id))}>{t.tab || t.name}</button></li>)}</ul>
      <div className="plan-mid"><Towel dir="r" className="plan-pic"><Stack list={TOPICS} now={T.n} sizes="(max-width: 1023px) 100vw, 28vw" /></Towel>
        <div className="plan-text" data-r>{topic === 'stay' ? <><ul className="offers">{offers.map((o) => <li key={o.id}><button type="button" aria-pressed={o.id === O.id} onClick={() => setOffer(o.id)} {...onTouch(() => setOffer(o.id))}>{o.name}</button></li>)}</ul><p>{O.text}</p><div className="row"><button type="button" className="text-btn" onClick={() => addTag(O.name)} disabled={tags.includes(O.name)}>{tags.includes(O.name) ? 'Offer added' : 'Use this offer'}</button><button type="button" className="text-btn" aria-haspopup="dialog" onClick={() => setDlg('terms')}>Terms</button></div></> : <><h3>{T.name}</h3><p>{T.text}</p></>}</div></div>
      <address data-r><a href={PHONE[1]}>{PHONE[0]}</a><a href={`mailto:${MAIL}`}>{MAIL.split('@')[0]}@<wbr />{MAIL.split('@')[1]}</a><span>{ADDRESS} <button type="button" className="text-btn" aria-haspopup="dialog" onClick={() => setDlg('map')}>See the map</button></span></address></div>
    <form ref={form} onSubmit={send} noValidate data-r aria-label="Stay enquiry">
      <div className="tags"><h3>Your stay so far</h3>{tags.length ? <ul>{tags.map((t) => <li key={t}><button type="button" onClick={() => dropTag(t)} aria-label={`Remove ${t}`}>{t}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8" /></svg></button></li>)}</ul> : <p>Your picks from this page arrive here.</p>}</div>
      <div className="grid">
        <label className="w2">Your name<input name="name" autoComplete="name" value={f.name} onChange={put('name')} {...aria('name')} /><E k="name" /></label>
        <label className="w2">Email or phone<input name="contact" autoComplete="email" value={f.contact} onChange={put('contact')} {...aria('contact')} /><E k="contact" /></label>
        {FIELDS[topic].map(([k, l, t]) => <label key={k} className={k === 'kind' ? 'w2' : ['time', 'number'].includes(t) ? 'f2' : 'f3'}>{l}{Array.isArray(t) ? <select name={k} value={f[k]} onChange={put(k)}>{t.map((x) => <option key={x}>{x}</option>)}</select> : <input name={k} type={t} min={t === 'date' ? (k === 'to' && f.from ? f.from : day) : t === 'number' ? (k === 'kids' ? 0 : 1) : undefined} value={f[k]} onChange={put(k)} {...aria(k)} />}<E k={k} /></label>)}
        <label className="w4">Anything we should know?<textarea name="note" rows="2" value={f.note} onChange={put('note')} /></label>
      </div>
      <div className="send"><button className="btn">{T.way === 'mail' ? 'Write the email' : 'Open WhatsApp'}</button><p role="status">{said || (T.way === 'mail' ? 'Opens your email app with everything filled in.' : 'Opens WhatsApp with everything filled in.')}</p></div>
    </form>
    <Dialog open={dlg === 'terms'} onClose={() => setDlg('')} title={O.name}><p>{O.text}</p><ul className="ticks">{O.terms.map((t) => <li key={t}>{t}</li>)}</ul></Dialog>
    <Dialog open={dlg === 'map'} onClose={() => setDlg('')} title="Find the resort" className="wide"><p>{ADDRESS}</p><iframe title="Map of Montigo Resorts Seminyak" src="https://www.google.com/maps?q=Montigo+Resorts+Seminyak&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></Dialog>
  </section>;
}
