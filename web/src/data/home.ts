/** Homepage content. In production this maps to a CMS; here it's typed mock data. */

const U = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const IMAGES = {
  heroPoster: U('photo-1514933651103-005eec06c04b', 1600),
  welcome: U('photo-1466978913421-dad2ebd01d17', 1000),
  bistro: U('photo-1600891964092-4316c288032e', 800),
  cafeBar: U('photo-1470337458703-46ad1756a187', 800),
  deck: U('photo-1517248135467-4c7edcad34c4', 1200),
  beerGarden: U('photo-1544148103-0773bf10d330', 1600),
  functions: U('photo-1519671482749-fd09be7ccebf', 900),
  corporate: U('photo-1511795409834-ef04bbd61622', 900),
  community: U('photo-1543007630-9710e4a00a20', 1200),
};

export const HERO_VIDEO =
  'https://cdn.coverr.co/videos/coverr-pouring-a-glass-of-beer-4611/1080p.mp4';

export type Dish = {
  name: string;
  price: string;
  cat: 'share' | 'mains' | 'grill' | 'kids' | 'sweet';
  diet?: string[];
  fav?: boolean;
  img: string;
};

export const DISHES: Dish[] = [
  { name: 'Salt & Pepper Squid', price: '$18', cat: 'share', diet: ['GF'], img: U('photo-1559737558-2f5a35f4523b', 600) },
  { name: 'Loaded Potato Skins', price: '$16', cat: 'share', fav: true, img: U('photo-1541592106381-b31e9677c0e5', 600) },
  { name: 'Dumpling Basket', price: '$15', cat: 'share', img: U('photo-1496116218417-1a781b1c416c', 600) },
  { name: 'Chicken Parmigiana', price: '$26', cat: 'mains', fav: true, img: U('photo-1632778149955-e80f8ceca2e8', 600) },
  { name: 'Grilled Barramundi', price: '$32', cat: 'mains', diet: ['GF'], img: U('photo-1519708227418-c8fd9a32b7a2', 600) },
  { name: 'Slow-Braised Lamb', price: '$34', cat: 'mains', img: U('photo-1544025162-d76694265947', 600) },
  { name: 'Scotch Fillet 300g', price: '$39', cat: 'grill', diet: ['GF'], fav: true, img: U('photo-1600891964092-4316c288032e', 600) },
  { name: 'BBQ Pork Ribs', price: '$33', cat: 'grill', img: U('photo-1544025162-d76694265947', 600) },
  { name: "Kids' Fish & Chips", price: '$12', cat: 'kids', img: U('photo-1585032226651-759b368d7246', 600) },
  { name: "Kids' Cheeseburger", price: '$12', cat: 'kids', img: U('photo-1568901346375-23c9450c58cd', 600) },
  { name: 'Sticky Date Pudding', price: '$14', cat: 'sweet', fav: true, img: U('photo-1571877227200-a0d98ea607e9', 600) },
  { name: 'Pavlova', price: '$13', cat: 'sweet', diet: ['GF'], img: U('photo-1488477181946-6428a0291777', 600) },
];

export const FOOD_CATS = [
  { id: 'share', label: 'Share Plates' },
  { id: 'mains', label: 'Mains' },
  { id: 'grill', label: 'From the Grill' },
  { id: 'kids', label: "Kids'" },
  { id: 'sweet', label: 'Sweet' },
] as const;

export const TIMELINE = [
  { year: '1917', title: 'A local is born', text: 'Arthur T. Kelly buys the Mornington Hotel and renames it the Motor Club Hotel.' },
  { year: '1940s', title: 'The driving circuit', text: 'Motor-club members gather for entertainment and a local driving circuit.' },
  { year: '1960s', title: 'Second generation', text: 'Flt. Lt. Thomas Kelly and wife Betty run the hotel for three decades.' },
  { year: '1990s', title: 'Modernised', text: 'The family reshapes the venue through changing times, always keeping the welcome.' },
  { year: 'Today', title: 'Four generations on', text: 'Still family-owned, serving 2,500 Cranbourne locals every week.' },
];

export const AWARDS = [
  { year: '2024', title: "Best Family Bistro", body: 'Casey Hospitality Awards' },
  { year: '2023', title: 'Excellence in Service', body: 'AHA Victoria' },
  { year: '2023', title: 'Community Venue of the Year', body: 'Cranbourne Business Awards' },
  { year: '2022', title: "Diners' Choice", body: 'TripAdvisor' },
];

export const REVIEWS = [
  { name: 'Marie D.', suburb: 'Cranbourne', source: 'Google', n: 5, text: "Our whole family's local. The Sunday roast is the best in Casey and the staff always remember us." },
  { name: 'James P.', suburb: 'Clyde North', source: 'Google', n: 5, text: 'Booked the function room for my 40th. Deb and the team made it effortless — great value and the platters were huge.' },
  { name: 'Anh T.', suburb: 'Cranbourne East', source: 'TripAdvisor', n: 5, text: 'The beer garden under the elms is gorgeous on a warm night. Kids ran around while we relaxed. We come back weekly.' },
  { name: 'Steve M.', suburb: 'Botanic Ridge', source: 'Google', n: 5, text: 'Drive-thru dinner on a busy weeknight is a lifesaver. Proper pub feed without leaving the car.' },
  { name: 'Carol W.', suburb: 'Junction Village', source: 'Facebook', n: 5, text: 'Four generations of this family have looked after this town. You feel it the moment you walk in.' },
];

export const INSTAGRAM = [
  U('photo-1600891964092-4316c288032e', 500),
  U('photo-1544148103-0773bf10d330', 500),
  U('photo-1514933651103-005eec06c04b', 500),
  U('photo-1559737558-2f5a35f4523b', 500),
  U('photo-1517248135467-4c7edcad34c4', 500),
  U('photo-1571877227200-a0d98ea607e9', 500),
];

export const COMMUNITY_PARTNERS = [
  'Cranbourne Football Club',
  'Casey Cardinia Cricket',
  'Local Lions Club',
  'Casey Fields Netball',
  'Cranbourne RSL',
];
