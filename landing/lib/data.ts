// Landing content. In production this maps to the Sanity CMS.
const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const IMAGES = {
  heroPoster: U('photo-1514933651103-005eec06c04b', 1800),
  welcome: U('photo-1466978913421-dad2ebd01d17', 1000),
  bistro: U('photo-1600891964092-4316c288032e', 800),
  cafe: U('photo-1470337458703-46ad1756a187', 800),
  deck: U('photo-1517248135467-4c7edcad34c4', 900),
  beerGarden: U('photo-1544148103-0773bf10d330', 1600),
  functions: U('photo-1519671482749-fd09be7ccebf', 900),
};

export const NAV = [
  { label: 'Eat & Drink', href: '#dining' },
  { label: 'Beer Garden', href: '#beer-garden' },
  { label: 'Functions', href: '#functions' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
];

export const SPACES = [
  { title: 'The Bistro', img: IMAGES.bistro, copy: 'Chef-led pub classics done properly — the heart of the hotel, seven days a week.', tag: 'Dine In' },
  { title: 'Café Bar', img: IMAGES.cafe, copy: 'Local brews and wines from Gippsland and the Mornington Peninsula, poured with care.', tag: 'Drinks' },
  { title: 'Alfresco Deck', img: IMAGES.deck, copy: '80 seats under the Chinese Elms — open late, dog-friendly, sport on the big screen.', tag: 'Outdoor' },
];

export const GARDEN_FEATURES = ['80 seats under the elms', 'Open late, seven days', 'Big-screen live sport', 'Dog-friendly'];

export const PACKAGES = [
  { tag: 'Fri–Sun', price: '$2,500', title: 'Weekend Celebration', points: ['Room hire 8pm–12:30am', '$1,000 bar tab', '6 hot food platters', 'Linen, security & staff'] },
  { tag: 'Mon–Thu', price: '$1,400', title: 'Weeknight Function', points: ['Room hire 7:30pm–12am', '$600 bar tab', '4 hot food platters', 'Linen, security & cleaning'] },
];

export const REVIEWS = [
  { name: 'Marie D.', suburb: 'Cranbourne', text: "Our whole family's local. The Sunday roast is the best in Casey and the staff always remember us." },
  { name: 'James P.', suburb: 'Clyde North', text: 'Booked the function room for my 40th. Deb and the team made it effortless — great value, huge platters.' },
  { name: 'Anh T.', suburb: 'Cranbourne East', text: 'The beer garden under the elms is gorgeous on a warm night. We come back every week.' },
];

export const STATS = [
  { value: '2,500+', label: 'locals a week' },
  { value: '108', label: 'years of welcome' },
  { value: '4', label: 'generations' },
];
