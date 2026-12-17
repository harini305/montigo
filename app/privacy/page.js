import Header from '@/components/Header';
import Footer from '@/components/Footer';
import text from '@/lib/privacy.json';
export const metadata = { title: 'Privacy policy', description: 'How Montigo Resorts collects, uses and protects personal data.' };
export default function Privacy() {
  return <><Header solid /><main className="doc"><h1>Privacy policy</h1>{text.map((s, i) => <section key={i}>{s.h && <h2>{s.h}</h2>}{s.p.map((p, k) => <p key={k} className={/^\([a-zA-Z]{1,4}\) /.test(p) ? 'item' : undefined}>{p}</p>)}</section>)}</main><Footer /></>;
}
