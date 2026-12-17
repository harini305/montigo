// Photos and fonts keep their names for a year in the visitor's browser. Give a changed file a new name.
const keep = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
// Every old address lands on the section that replaced it (docs/source-audit/02-page-inventory.md).
const to = (destination, ...list) => list.map((source) => ({ source, destination, permanent: false }));
export default {
  images: { unoptimized: true }, devIndicators: false, poweredByHeader: false,
  headers: async () => [{ source: '/img/:path*', headers: keep }, { source: '/fonts/:path*', headers: keep }],
  redirects: async () => [
    ...to('/#rooms', '/accommodation', '/accommodation/:path*'),
    ...to('/#dining', '/dining', '/dining/:path*', '/offers/hinotori-all-you-can-eat', '/offers/hinotori-saturday-brunch-dining', '/offers/morning-feast'),
    ...to('/#wellness', '/wellness', '/fitness', '/offers/couplemassage', '/offers/the-art-of-relaxation', '/offers/radiance-ritual', '/offers/spa-festive-art-relaxation', '/offers/spa-festive-radiance-ritual', '/press/montigo-wellness-ayurvedic'),
    ...to('/#activities', '/activities', '/activities/:path*'),
    ...to('/#plan', '/contact', '/events', '/offers', '/offers/:path*'),
    ...to('/', '/about', '/gallery', '/press', '/press/:path*', '/resources', '/resources/:path*', '/sightseeing', '/careers', '/new-years-eve-seminyak'),
  ],
};
