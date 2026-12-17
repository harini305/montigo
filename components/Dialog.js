'use client';
import { useEffect, useRef } from 'react';
export default function Dialog({ open, onClose, title, className = '', children }) {
  const r = useRef(null);
  useEffect(() => {
    const d = r.current; if (open && !d.open) d.showModal(); if (!open && d.open) d.close();
    document.documentElement.classList.toggle('dialog-open', !!document.querySelector('dialog[open]'));
  }, [open]);
  return <dialog ref={r} aria-label={title} className={className} onClose={onClose} onClick={(e) => e.target === r.current && onClose()}>
    {open && <div className="dlg"><div className="dlg-top"><h2>{title}</h2><button type="button" className="btn quiet" onClick={onClose}>Close</button></div>{children}</div>}
  </dialog>;
}
