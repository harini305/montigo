import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Pic from '@/components/Pic';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return <><Header solid /><main className="lost"><Pic n="garden-pool" alt="The garden pool with blue parasols" sizes="100vw" eager /><div><h1>This page has gone for a swim</h1><p>The address has changed or never existed. The pool, the rooms and the restaurants are all on the home page.</p><a className="btn" href="/">Back to the resort</a></div></main><Footer /></>;
}
