const U = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const PAGE_IMG = {
  eatDrink: U('photo-1552566626-52f8b828add9', 1600),
  menu: U('photo-1414235077428-338989a2e8c0', 1600),
  beerGarden: U('photo-1544148103-0773bf10d330', 1600),
  cafe: U('photo-1445116572660-236099ec97a0', 1600),
  functions: U('photo-1519671482749-fd09be7ccebf', 1600),
  giftCards: U('photo-1549465220-1a8b9238cd48', 1600),
  ourStory: U('photo-1470337458703-46ad1756a187', 1600),
  community: U('photo-1543007630-9710e4a00a20', 1600),
  gallery: U('photo-1514933651103-005eec06c04b', 1600),
  whatsOn: U('photo-1459749411175-04bf5292ceea', 1600),
  contact: U('photo-1517248135467-4c7edcad34c4', 1600),
  book: U('photo-1600891964092-4316c288032e', 1600),
};

/* ---------- Full menu ---------- */
export type MenuItem = { name: string; desc: string; price: string; diet?: string[]; fav?: boolean };
export type MenuSection = { id: string; title: string; note?: string; items: MenuItem[] };

export const MENU: MenuSection[] = [
  { id: 'starters', title: 'To Start & Share', items: [
    { name: 'Salt & Pepper Squid', desc: 'Lightly dusted, lemon aioli, fresh lemon', price: '$18', diet: ['GF'] },
    { name: 'Loaded Potato Skins', desc: 'Bacon, cheddar, sour cream, chives', price: '$16', fav: true },
    { name: 'Dumpling Basket', desc: 'Steamed pork & chive, black vinegar', price: '$15' },
    { name: 'Garlic & Cheese Pizza Bread', desc: 'Stone-baked, mozzarella, herb butter', price: '$14', diet: ['V'] },
  ]},
  { id: 'mains', title: 'Bistro Mains', items: [
    { name: 'Chicken Parmigiana', desc: 'Ham, napoli, mozzarella, chips & salad', price: '$26', fav: true },
    { name: 'Grilled Barramundi', desc: 'Lemon butter, seasonal greens, chat potatoes', price: '$32', diet: ['GF'] },
    { name: 'Slow-Braised Lamb Shoulder', desc: 'Rosemary jus, mash, glazed carrots', price: '$34' },
    { name: 'Pumpkin & Sage Risotto', desc: 'Parmesan, toasted pepitas', price: '$24', diet: ['V', 'GF'] },
  ]},
  { id: 'grill', title: 'From the Grill', items: [
    { name: 'Scotch Fillet 300g', desc: 'Grass-fed, chips, salad, choice of sauce', price: '$39', diet: ['GF'], fav: true },
    { name: 'BBQ Pork Ribs', desc: 'Full rack, smoky BBQ glaze, slaw, chips', price: '$33' },
    { name: 'Kelly’s Angus Burger', desc: 'Double patty, cheese, bacon, house sauce', price: '$23' },
  ]},
  { id: 'kids', title: "Kids' Menu (under 12)", items: [
    { name: "Fish & Chips", desc: 'Battered flathead, chips, tomato sauce', price: '$12' },
    { name: 'Cheeseburger & Chips', desc: 'Beef patty, cheese, soft bun', price: '$12' },
    { name: 'Chicken Nuggets', desc: 'Six nuggets, chips', price: '$11' },
  ]},
  { id: 'sweet', title: 'Something Sweet', items: [
    { name: 'Sticky Date Pudding', desc: 'Butterscotch, vanilla ice cream', price: '$14', fav: true },
    { name: 'Pavlova', desc: 'Seasonal fruit, chantilly cream', price: '$13', diet: ['GF'] },
  ]},
];

export const DIET_LEGEND = [
  { code: 'GF', label: 'Gluten Free' },
  { code: 'V', label: 'Vegetarian' },
  { code: 'VG', label: 'Vegan available' },
];

/* ---------- Gallery ---------- */
export type GalleryCat = 'Venue' | 'Food' | 'Functions' | 'Events';
export const GALLERY: { src: string; cat: GalleryCat; alt: string }[] = [
  { src: U('photo-1514933651103-005eec06c04b', 800), cat: 'Venue', alt: 'The bar at Kelly’s Hotel' },
  { src: U('photo-1600891964092-4316c288032e', 800), cat: 'Food', alt: 'Steak and chips from the grill' },
  { src: U('photo-1544148103-0773bf10d330', 800), cat: 'Venue', alt: 'Beer garden under the elms' },
  { src: U('photo-1519671482749-fd09be7ccebf', 800), cat: 'Functions', alt: 'A celebration in the function room' },
  { src: U('photo-1559737558-2f5a35f4523b', 800), cat: 'Food', alt: 'Salt and pepper squid' },
  { src: U('photo-1517248135467-4c7edcad34c4', 800), cat: 'Venue', alt: 'The alfresco deck at dusk' },
  { src: U('photo-1571877227200-a0d98ea607e9', 800), cat: 'Food', alt: 'Sticky date pudding' },
  { src: U('photo-1459749411175-04bf5292ceea', 800), cat: 'Events', alt: 'Live sport on the big screen' },
  { src: U('photo-1511795409834-ef04bbd61622', 800), cat: 'Functions', alt: 'Guests toasting at a function' },
  { src: U('photo-1470337458703-46ad1756a187', 800), cat: 'Venue', alt: 'Café bar seating' },
  { src: U('photo-1496116218417-1a781b1c416c', 800), cat: 'Food', alt: 'Dumpling basket' },
  { src: U('photo-1543007630-9710e4a00a20', 800), cat: 'Events', alt: 'Community gathering at the pub' },
];

/* ---------- What's On ---------- */
export type Ev = { day: string; mon: string; date: string; title: string; time: string; cat: string; desc: string };
export const EVENTS: Ev[] = [
  { day: '18', mon: 'Jul', date: '2026-07-18', title: 'Friday Live Music', time: '7:30pm', cat: 'Music', desc: 'Local acoustic acts on the deck. No cover charge.' },
  { day: '22', mon: 'Jul', date: '2026-07-22', title: 'Trivia Night', time: '7:00pm', cat: 'Trivia', desc: 'Teams of up to six. Bar tab & meal-voucher prizes.' },
  { day: '26', mon: 'Jul', date: '2026-07-26', title: 'AFL Live & Loud', time: '1:00pm', cat: 'Sport', desc: 'Every game, every screen. Game-day menu specials.' },
  { day: '02', mon: 'Aug', date: '2026-08-02', title: 'Sunday Roast Session', time: '12:00pm', cat: 'Dining', desc: 'Slow-roasted lamb & all the trimmings, live jazz.' },
  { day: '15', mon: 'Aug', date: '2026-08-15', title: 'Meat Raffle', time: '6:00pm', cat: 'Community', desc: 'Weekly raffle supporting local sporting clubs.' },
  { day: '03', mon: 'Nov', date: '2026-11-03', title: 'Melbourne Cup Day', time: '11:00am', cat: 'Special', desc: 'Sweeps, best-dressed prizes, two-course lunch package.' },
];

/* ---------- FAQs ---------- */
export const FAQ_GROUPS = [
  { group: 'Visiting', items: [
    { q: 'Do you have parking?', a: 'Yes — free on-site parking is available, with additional street parking on Childers and High Streets.' },
    { q: 'What are your opening hours?', a: 'We’re open seven days from 10:00am until late. The kitchen serves lunch and dinner daily.' },
    { q: 'Are you family and kid friendly?', a: 'Absolutely. We have a dedicated kids’ menu, high chairs, and plenty of room on the deck for little ones.' },
    { q: 'Are dogs allowed?', a: 'Well-behaved dogs are welcome on the alfresco deck on a lead. Water bowls provided.' },
  ]},
  { group: 'Dining & Bookings', items: [
    { q: 'Do I need to book a table?', a: 'Walk-ins are always welcome, but we recommend booking for weekends, large groups and public holidays. Book online anytime.' },
    { q: 'Do you cater for dietary requirements?', a: 'Yes — we offer gluten-free, vegetarian and vegan options, marked on our menu. Let our staff know of any allergies.' },
    { q: 'Is there a drive-thru?', a: 'Yes. Our drive-thru bottle shop and food pick-up is off Childers Street — order ahead and collect without leaving the car.' },
  ]},
  { group: 'Functions', items: [
    { q: 'How do I book a function?', a: 'Submit an enquiry through our Functions page and Deb or Peter will call you back within one business day, or call (03) 5996 1004.' },
    { q: 'What is included in a function package?', a: 'Packages from $1,400 include private room hire, a bar tab, hot finger-food platters, linen, security and staff. Full details are on the Functions page.' },
    { q: 'How many guests can you seat?', a: 'Our function room comfortably hosts intimate gatherings through to larger celebrations. Tell us your numbers in your enquiry and we’ll match the right space.' },
  ]},
  { group: 'Gift Cards', items: [
    { q: 'Where can gift cards be used?', a: 'Kelly’s gift cards are redeemable across the bistro, bar and bottle shop, valid for three years from purchase.' },
    { q: 'Can I buy a gift card online?', a: 'Yes — choose an amount on our Gift Cards page and it’s delivered by email, ready to print or forward.' },
  ]},
];

export const GIFT_AMOUNTS = [50, 75, 100, 150, 200];
