// Every fact here comes from docs/source-audit (03-content-inventory.md and the page texts).
export const NAV = [['resort', 'Resort'], ['rooms', 'Rooms'], ['dining', 'Dining'], ['wellness', 'Wellness'], ['activities', 'Activities'], ['plan', 'Offers']];
export const MAIL = 'reservations.seminyak@montigoresorts.com';
export const WA = { main: '6287778717145', spa: '6288245697939' };
export const PHONE = ['(0361) 3019888', 'tel:+623613019888'];
export const ADDRESS = 'Jl. Petitenget, Kerobokan Kelod, Badung, Bali 80361';

export const HERO = [
  { n: 'hero-pool', name: 'the garden pool from above', alt: 'A guest floating in the garden pool, seen from above, with three blue parasols on the lawn' },
  { n: 'hero-path', name: 'the palm path', alt: 'A family walking down a palm-lined path at the resort' },
  { n: 'hero-garden', name: 'the garden pool', alt: 'Blue loungers and parasols on the lawn beside the garden pool' },
  { n: 'hero-tadds', name: 'the pool at TADDS', alt: 'Daybeds along the checkered pool at TADDS' },
];

export const PLACES = {
  pools: [{ n: 'tadds-pool', alt: 'Loungers beside the checkered pool at TADDS' }, { n: 'garden-pool', alt: 'The garden pool with blue parasols on the lawn' }],
  kids: [{ n: 'kids', alt: 'The slide and play area at Tilo Kids Club' }, { n: 'carving', alt: 'A child carving a key chain with a resort instructor' }],
  retreat: [{ n: 'room-gardenpool-2', alt: 'The pool at Montigo Retreat among palms' }, { n: 'path', alt: 'Two guests walking along a garden path' }],
};

export const AWARDS = [
  ['Montigo Resorts Seminyak', ['Best Luxury Family Resort in Asia', 'Best Luxury Boutique Resort in Indonesia', 'Best Luxury Honeymoon Resort in Southern Asia']],
  ['Montigo Wellness', ['Best Luxury Spa Retreat in Asia', 'Best Luxury Rejuvenation Spa, global winner', 'Best Luxury Hotel Spa in Southern Asia']],
  ['Hinotori', ['Best Asian Fusion Cuisine in Asia', 'Best Japanese Cuisine in Indonesia', 'Best Luxury Theme Restaurant in Asia']],
  ['TADDS', ['Best Indonesian Cuisine in Asia', 'Best Luxury Boutique Resort Restaurant in Asia', 'Best Luxury Family Restaurant, global winner']],
];

const RETREAT = ['Faster private check-in', 'Club Lounge access', 'Sunset cocktail and yoga class', '24-hour butler service', 'VIP amenities and turndown', 'Coffee machine with capsules'];
const R = (id, name, size, bed, bath, where, spot, text, alts, extra = []) => ({ id, name, size, bed, bath, where, spot, text, pics: alts.map((alt, i) => ({ n: `room-${id}-${i + 1}`, alt })), extra });
export const ROOMS = [
  R('serenity', 'Serenity Suite', 37, 'King or twin', 'Bath and shower', 'In Montigo Retreat', 'serenity', 'A private balcony in the quietest corner of the resort, with butler service and the Club Lounge included.', ['Serenity Suite bedroom under a high timber ceiling', 'Serenity Suite with the door open to the garden', 'Serenity Suite bed and open bathroom'], RETREAT),
  R('deluxe', 'Deluxe Room', 38, 'King or twin', 'Double vanity, shower', 'By the family pool', 'poolside', 'Raised just above the Seminyak roofline, with a private balcony. Connecting rooms are available for families.', ['Deluxe Room with sliding doors to the balcony', 'Deluxe Room bed with a view out to the balcony', 'Deluxe Room balcony looking over palm trees'], ['Connecting rooms available']),
  R('premier', 'Premier Room', 47, 'King or twin', 'Bathtub and shower', 'By the family pool', 'poolside', 'Sliding glass doors frame the pool, so a morning swim or an aqua aerobics class is a few footsteps away.', ['Premier Room with a king bed and driftwood art', 'Premier Room bed beside the sliding doors', 'Premier Room terrace overlooking the pool'], ['Non-smoking room']),
  R('superior', 'Superior Room', 50, 'King or twin', 'Bathtub and shower', 'Beside the suites', 'superior', 'Comfortable, affordable and made for good sleep, with Egyptian cotton sheets and a terrace or garden outside.', ['Superior Room with a king bed and timber wall', 'Superior Room opening to palm trees', 'Superior Room terrace with a table for two']),
  R('gardenpool', 'Garden Pool Suite', 51, 'King', 'Bathtub and shower', 'By the garden pool', 'gardenpool', 'A canopy bed and a private terrace, surrounded by trees and vines. Butler service and the Club Lounge are included.', ['Garden Pool Suite with a canopy bed', 'The garden pool beside the suites', 'Garden Pool Suite canopy bed seen from the front'], RETREAT),
  R('balcony', 'Balcony Suite', 63, 'King or twin', 'Bathtub and shower', 'On the second level', 'balcony', 'A living area, rain shower and a furnished balcony upstairs, level with the palm crowns. Connecting rooms are available.', ['Balcony Suite with a living area and bedroom', 'Balcony Suite daybed overlooking the palms', 'Balcony Suite outdoor seating among palm trees'], ['Connecting rooms available']),
  R('garden', 'Garden Suite', 80, 'King or twin', 'Bathtub and shower', 'Along the main path', 'garden', 'Step out to a furnished terrace or garden of your own. Connecting rooms are available for families travelling together.', ['Garden Suite with a living area and bedroom', 'Garden Suite terrace opening onto a private lawn', 'Garden Suite terrace seen from the garden'], ['Connecting rooms available']),
  R('twobed', 'Two-Bedroom Suite', 118, 'King and twin rooms', 'Bathtub and shower', 'In Montigo Retreat', 'twobed', 'Two separate bedrooms around a spacious living room, for families and friends who like being together with doors to close.', ['Two-Bedroom Suite living and dining room', 'Two-Bedroom Suite living room with rattan chairs', 'Two-Bedroom Suite twin bedroom'], RETREAT),
];
export const COMMON = ['Multi-lingual cable TV', 'In-room workspace'];

// The resort's own map, in its own units. [x1, y1, x2, y2, height]
export const MAP = [
  ['twobed', 448, 603, 590, 750, 34], ['serenity', 600, 603, 673, 657, 26], ['gardenpool', 697, 603, 769, 680, 30], ['gardenpool', 697, 702, 769, 750, 30],
  ['wellness', 777, 603, 840, 750, 22], ['gym', 848, 685, 903, 750, 20], ['poolside', 880, 603, 1247, 676, 44], ['tiigo', 1145, 699, 1215, 750, 16],
  ['kids', 1319, 635, 1433, 715, 24], ['lobby', 1458, 688, 1523, 737, 22], ['superior', 448, 787, 583, 896, 34],
  ['garden', 589, 787, 1342, 896, 22], ['balcony', 589, 787, 1342, 896, 22, 22], ['tadds', 1355, 832, 1649, 896, 26],
];
export const POOLS = [[597, 700, 688, 750], [926, 692, 1077, 750], [1449, 761, 1611, 823]];

export const VENUES = [
  { id: 'tadds', name: 'TADDS', dish: 'd-tadds-b', room: 'r-tadds', pos: '50% 22%', dishAlt: 'Wood-fired pizzas with basil on wooden boards', roomAlt: 'A couple having lunch beside the pool at TADDS', tag: 'Table at TADDS',
    text: 'Crispy duck, babi guling and wood-fired pizza, served beside the pool from breakfast to dinner. Families and visitors who aren’t staying are just as welcome.',
    facts: ['Breakfast buffet 07:00 to 10:30, IDR 150,000 nett', 'Ages 5 and under free'],
    more: [['Balinese dishes', 'Crispy duck, babi guling, chicken betutu'], ['From the oven', 'Wood-fired pizza and Italian comfort dishes'], ['Breakfast buffet', 'Daily 07:00 to 10:30, IDR 150,000 nett per person. Pastries, tropical fruit, Indonesian and continental dishes, eggs made to order'], ['Children', '5 and under free, ages 6 to 11 half price']] },
  { id: 'hinotori', name: 'Hinotori', dish: 'd-hinotori', room: 'r-hinotori', pos: '50% 45%', dishAlt: 'Sushi, yakitori and grilled dishes on a timber table at Hinotori', roomAlt: 'The long counter and lanterns inside Hinotori', tag: 'Table at Hinotori',
    text: 'Sushi, yakitori and lava stone grills, prepared in front of you. Friday is all you can eat, and brunch runs every Saturday.',
    facts: ['Friday IDR 399,000 nett', 'Saturday IDR 299,000 nett, 11:30 to 16:00', 'Ages 5 and under free'],
    more: [['On the menu', 'Signature sushi rolls, yakitori skewers, lava stone grilled barramundi, salmon and beef, Japanese desserts and sake cocktails'], ['All you can eat', 'Every Friday, lunch and dinner, IDR 399,000 nett per person, 90 minutes'], ['Saturday brunch', '11:30 to 16:00, IDR 299,000 nett per person, 90 minutes'], ['Children', '5 and under free, ages 6 to 11 half price']] },
  { id: 'tiigo', name: 'TIIGO', dish: 'd-tiigo', room: 'r-tiigo', pos: '50% 70%', dishAlt: 'Pepperoni pizza with fresh rocket', roomAlt: 'Guests on the lawn around the thatched bar at TIIGO', tag: 'Table at TIIGO',
    text: 'The garden bar in the middle of the resort. Share a pizza on the lawn, or take a quiet hour while the children play at Tilo Kids Club.',
    facts: ['Western and Asian classics', 'Cocktails and red dragon shakes'],
    more: [['Plates', 'Gado gado, Montigo club sandwich, seafood marinara pizza, Thai beef salad, chicken quesadilla, BBQ pork ribs sandwich'], ['Sweet', 'Coconut crème brûlée and red dragon shakes'], ['Good to know', 'TIIGO also hosts banquets for anniversaries and group celebrations']] },
  { id: 'room', name: 'In-room dining', dish: 'd-room', room: 'r-room', pos: '50% 22%', dishAlt: 'Grilled meats with vegetables and corn', roomAlt: 'A chef grilling on a private terrace while a couple dines', tag: 'In-room dining',
    text: 'Grilled beef tenderloin, barramundi steak or pork rib, brought straight to your door. Send a WhatsApp message ahead and the resort’s kitchens do the rest.',
    facts: ['Pre-order by WhatsApp', 'Dark chocolate tart to finish'],
    more: [['From the grill', 'Australian beef tenderloin, barramundi steak, flame-grilled pork rib, local chicken bratwurst'], ['On the side', 'Broccoli and cauliflower gratin'], ['Sweet', 'Dark chocolate tart'], ['How it works', 'Pre-order with a WhatsApp message']] },
];

export const CARE = [
  { id: 'couple', name: 'Couple massage', pic: 'spa-couple', back: 'spa-stone', alt: 'Two guests having a massage side by side', backAlt: 'Hot stones placed along a guest’s back', pos: '62% 50%', line: 'IDR 750,000 for two', tag: 'Couple massage',
    text: 'A full body massage, side by side in a private treatment room, with a welcome drink.', facts: ['60 minutes', 'IDR 750,000 net per couple', 'Book one day ahead'] },
  { id: 'art', name: 'The Art of Relaxation', pic: 'spa-oil', back: 'spa-head', alt: 'Warm oil ritual under a hanging copper vessel', backAlt: 'A therapist massaging a guest’s forehead', pos: '64% 50%', line: '105 min · IDR 925,000', tag: 'The Art of Relaxation', december: true,
    text: 'Shirodhara with an Ayurvedic full body massage, or with an Indian head massage and upper body treatment.', facts: ['105 minutes', 'IDR 925,000 nett', '1 to 31 December 2026'] },
  { id: 'glow', name: 'Radiance Ritual', pic: 'spa-glow', back: 'spa-scrub', alt: 'A therapist massaging a guest’s back beside a garden', backAlt: 'A pink herbal scrub brushed over a guest’s back', pos: '60% 50%', line: '105 min · IDR 860,000', tag: 'Radiance Ritual', december: true,
    text: 'Hot stones with a lavender salt scrub, or a yogurt and honey facial with a salt and honey body scrub.', facts: ['105 minutes', 'IDR 860,000 nett', '1 to 31 December 2026'] },
];

export const PLAY = [
  { id: 'kids', name: 'Tilo Kids Club', n: 'kids', dye: '#E0A11B', dark: false, alt: 'Children’s slide and play area at Tilo Kids Club', text: 'A movie room, PlayStation, science experiments and games across 300 sqm, all supervised. Free for in-house guests aged 4 to 12. Under fours are welcome with a parent or nanny.' },
  { id: 'yoga', name: 'Hatha yoga', n: 'yoga', dye: '#0E8A8A', dark: true, alt: 'Three people in a yoga pose beside a garden wall', text: 'Roll out a mat in the garden for a class with the resort’s yoga teachers. Early risers can start at 6:00, and there are later classes for everyone who prefers to sleep in.' },
  { id: 'boxing', name: 'Kick boxing', n: 'boxing', dye: '#C8441F', dark: true, alt: 'A guest kicking pads held by a trainer on the lawn', text: 'Train on the lawn with a professional coach holding the pads. Classes are built around strength, power and confidence, and the coaches keep them lively enough that the hour passes quickly.' },
  { id: 'pilates', name: 'Pilates', n: 'pilates', dye: '#4F7F33', dark: true, alt: 'A group stretching their arms overhead outside the suites', text: 'A guided class of controlled, precise movement for core strength, alignment and better posture. Classes meet outdoors among the palms, a short walk from the pools and the gym.' },
  { id: 'batik', name: 'Batik painting', n: 'batik', dye: '#B62E78', dark: true, alt: 'Guests and their teacher holding up finished batik paintings', text: 'Join an expert-led class and learn the traditional technique of making patterns with wax and dye. You design the fabric yourself, so every piece is a one-of-a-kind work of art.' },
  { id: 'carving', name: 'Key chain carving', n: 'carving', dye: '#8A5A2B', dark: true, alt: 'A girl carving a key chain with an instructor', text: 'Make a key chain from paper or leather and engrave it with your own design. A skilled instructor sits beside you with tips and a steady hand whenever you need one.' },
  { id: 'canang', name: 'Canang Sari', n: 'canang', dye: '#2F6FB5', dark: true, alt: 'A woman and child weaving flower offerings on the grass', text: 'Weave the small coconut-leaf basket that Balinese Hindus offer every day, fill it with flowers and learn what it means. The basket is tiny; the belief system behind it is anything but.' },
  { id: 'dress', name: 'Balinese dress up', n: 'dress', dye: '#6A3F8E', dark: true, alt: 'A family in traditional Balinese dress holding an offering', text: 'Put on a kebaya, kamen and udeng and visit a nearby Hindu temple together with a local guide. Afterwards there are family photographs on the resort lawn.' },
];

// Offers hide themselves after their last booking day.
export const OFFERS = [
  { id: 'advance', name: 'Advance Purchase', text: 'Book 60 days ahead and save 35%, or 90 days ahead and save 40%. Breakfast for two is included.', terms: ['Daily breakfast for two at TADDS', 'Free access to Atlas Beach Club', '20% off food, soft drinks and à la carte spa treatments', 'All bookings are refundable'] },
  { id: 'blissful', name: 'Blissful Getaway', text: 'Breakfast for two, Atlas Beach Club access and 20% off dining and spa, for a limited time.', terms: ['Daily breakfast for two at TADDS', 'Free access to Atlas Beach Club', '20% off food, soft drinks and à la carte spa treatments', 'Welcome drink on arrival, shuttle service and gym access'] },
  { id: 'lunar', name: 'Lunar New Year', until: '2027-02-05', text: 'From IDR 2,000,000++, with breakfast and a three-course meal for two. Stay 5 to 13 February 2027.', terms: ['Book by 5 February 2027, two nights or more', 'One three-course lunch or dinner for two at TADDS', '20% off food, soft drinks and à la carte spa treatments', 'Non-refundable'] },
  { id: 'discover', name: 'Discover Bali', until: '2027-05-31', text: 'A cooking class, jamu making or a Bali tour, plus two workshops of your choice. Three nights or more.', terms: ['Book by 31 May 2027, stay 1 June 2027 to 31 March 2028', 'One signature experience: cooking class, jamu making or Bali tour', 'Two workshops: key chain carving, batik or Canang Sari', '20% off food, soft drinks and à la carte spa treatments', 'Non-refundable'] },
];

export const TOPICS = [
  { id: 'stay', name: 'Rooms and offers', n: 'walk', alt: 'A family walking down a palm-lined path', way: 'mail', text: '' },
  { id: 'events', name: 'Weddings and events', n: 'wedding', alt: 'White chairs and a flower arch beside the garden pool', way: 'mail', text: 'Weddings, business meetings, team building and poolside parties. Share your date and number of guests to start planning with the events team.' },
  { id: 'table', name: 'Table', n: 'table', alt: 'Friends raising glasses at a candlelit table', way: 'main', text: 'Reserve at TADDS, Hinotori or TIIGO, or pre-order dinner to your room. Your request goes to the restaurants by WhatsApp.' },
  { id: 'spa', name: 'Spa', n: 'spa-desk', alt: 'A guest choosing a treatment at the spa desk', way: 'spa', text: 'Choose a treatment and a time that suits you. The couple massage needs one day’s notice.' },
  { id: 'transfer', name: 'Airport transfer', tab: 'Transfer', n: 'lobby', alt: 'The open-air lobby beside the pool', way: 'mail', text: 'Ngurah Rai airport is about 30 minutes away. Send your flight details and the resort will arrange a private car.' },
];
