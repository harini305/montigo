import './globals.css';
export const metadata = {
  metadataBase: new URL('https://seminyakmontigoresorts.vercel.app'),
  title: { default: 'Montigo Resorts Seminyak | Five-star family resort in Bali', template: '%s | Montigo Resorts Seminyak' },
  description: 'A five-star family resort on Jalan Petitenget, Seminyak: three swimming pools, eight room types, TADDS, Hinotori and TIIGO, Montigo Wellness and Tilo Kids Club.',
  openGraph: { images: ['/img/share.jpg'], siteName: 'Montigo Resorts Seminyak', type: 'website' },
};
export const viewport = { themeColor: '#16295C' };
export default function Layout({ children }) {
  return <html lang="en"><head>
    <script dangerouslySetInnerHTML={{ __html: "history.scrollRestoration='manual'" }} />
    <link rel="preload" href="/fonts/quattrocento-700.woff2" as="font" type="font/woff2" crossOrigin="" /><link rel="preload" href="/fonts/schibsted.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head><body>{children}</body></html>;
}
