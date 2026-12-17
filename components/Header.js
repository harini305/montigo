'use client';
import { useEffect, useState } from 'react';
import { NAV, WA } from '@/lib/data';
import { setTopic, useStay } from '@/lib/stay';
export default function Header({ solid }) {
  const [on, setOn] = useState({ dark: !!solid, hide: false, foot: false, cur: '' }), [open, setOpen] = useState(false), { tags } = useStay(), base = solid ? '/' : '';
  useEffect(() => {
    let raf = 0; const top = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? 1e5;
    const read = () => { raf = 0; const h = innerHeight, foot = document.querySelector('.foot')?.getBoundingClientRect().top < h - 8; let cur = ''; for (const [id] of NAV) if (top(id) < h * .45) cur = id; setOn({ dark: !!solid || scrollY > h * .82, hide: !solid && innerWidth >= 1024 && top('plan') < h * .4, foot, cur }); };
    const go = () => { raf ||= requestAnimationFrame(read); }, esc = (e) => e.key === 'Escape' && setOpen(false); addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); addEventListener('keydown', esc); read();
    return () => { removeEventListener('scroll', go); removeEventListener('resize', go); removeEventListener('keydown', esc); cancelAnimationFrame(raf); };
  }, [solid]);
  useEffect(() => { document.documentElement.classList.toggle('menu-open', open); return () => document.documentElement.classList.remove('menu-open'); }, [open]);
  const shut = () => setOpen(false), away = (on.hide || (on.foot && !solid)) && !open;
  return <>
    <header className={`head ${on.dark || open ? 'dark' : ''} ${away ? 'away' : ''}`} inert={away ? true : undefined}>
      <a href={`${base}#home`} className="brand" onClick={shut}><img src="/img/logo.webp" width="312" height="68" alt="Montigo Resorts Seminyak, home" /></a>
      <nav id="nav" aria-label="Main" className={open ? 'open' : ''}>{NAV.map(([id, t]) => <a key={id} href={`${base}#${id}`} aria-current={on.cur === id ? 'true' : undefined} onClick={() => { shut(); if (id === 'plan') setTopic('stay'); }}>{t}</a>)}</nav>
      <a className="btn cta" href={`${base}#plan`} onClick={shut}>Plan your stay{tags.length > 0 && <b className="count">{tags.length}<span className="sr"> chosen</span></b>}</a>
      <button type="button" className="burger" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
    </header>
    <a className={`wa ${away || on.foot || on.cur === 'plan' ? 'away' : on.cur === '' ? 'top' : ''}`} href={`https://wa.me/${WA.main}`} target="_blank" rel="noopener" aria-label="Message the resort on WhatsApp" tabIndex={away || on.foot || on.cur === 'plan' ? -1 : undefined}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15l-1.300 4.900 5-1.300A10 10 0 1 0 12 2Zm0 18.200c-1.500 0-3-.400-4.300-1.200l-.300-.200-3 .800.800-2.900-.200-.300A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.200-.100-1.500-.700-1.700-.800-.200-.100-.400-.100-.600.100l-.800 1c-.100.200-.300.200-.500.100a6.700 6.700 0 0 1-3.300-2.900c-.300-.400.300-.400.700-1.300.100-.200 0-.300 0-.500l-.800-1.800c-.200-.500-.400-.400-.600-.400h-.500c-.200 0-.500.100-.700.300-.900.900-1 2.100-.300 3.400a9.600 9.600 0 0 0 3.700 3.300c1.800.800 2.500.800 3.400.700.500-.100 1.500-.600 1.700-1.200.200-.600.200-1.100.200-1.200-.100-.100-.300-.200-.500-.300Z" /></svg></a>
  </>;
}
