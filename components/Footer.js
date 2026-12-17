import { NAV } from '@/lib/data';
export default function Footer() {
  return <footer className="foot">
    <div><a href="/#home" className="brand"><img src="/img/logo.webp" width="312" height="68" alt="Montigo Resorts Seminyak, back to the top" loading="lazy" /></a>
      <nav aria-label="Footer">{NAV.map(([id, t]) => <a key={id} href={`/#${id}`}>{t}</a>)}</nav>
      <nav aria-label="Social"><a href="https://www.instagram.com/montigoresortsseminyak/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/montigoresortsseminyak/" target="_blank" rel="noopener">Facebook</a><a href="/privacy">Privacy</a></nav></div>
    <small>© 2026 Montigo Resorts Seminyak, Jl. Petitenget, Bali</small>
  </footer>;
}
