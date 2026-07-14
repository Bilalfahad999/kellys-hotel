/** Shared option lists — single source of truth reused across schemas. */

export const DIETARY = [
  { title: 'Gluten Free', value: 'GF' },
  { title: 'Vegetarian', value: 'V' },
  { title: 'Vegan', value: 'VG' },
  { title: 'Dairy Free', value: 'DF' },
  { title: 'Halal', value: 'Halal' },
];

export const MENU_TYPES = [
  { title: 'Bistro / Dinner', value: 'bistro' },
  { title: 'Lunch', value: 'lunch' },
  { title: "Kids'", value: 'kids' },
  { title: 'Drinks & Wine', value: 'drinks' },
  { title: 'Drive-Thru / Takeaway', value: 'driveThru' },
];

export const EVENT_CATEGORIES = [
  { title: 'Live Music', value: 'Music' },
  { title: 'Trivia', value: 'Trivia' },
  { title: 'Live Sport', value: 'Sport' },
  { title: 'Dining', value: 'Dining' },
  { title: 'Community', value: 'Community' },
  { title: 'Special / Seasonal', value: 'Special' },
];

export const FUNCTION_OCCASIONS = [
  { title: 'Birthday', value: 'Birthday' },
  { title: 'Engagement', value: 'Engagement' },
  { title: 'Corporate / EOFY', value: 'Corporate' },
  { title: 'Christmas Function', value: 'Christmas' },
  { title: 'Wake / Celebration of Life', value: 'Wake' },
  { title: 'Club / Community', value: 'Community' },
];

export const GALLERY_CATEGORIES = [
  { title: 'Venue', value: 'Venue' },
  { title: 'Food', value: 'Food' },
  { title: 'Functions', value: 'Functions' },
  { title: 'Events', value: 'Events' },
];

export const REVIEW_SOURCES = [
  { title: 'Google', value: 'Google' },
  { title: 'TripAdvisor', value: 'TripAdvisor' },
  { title: 'Facebook', value: 'Facebook' },
  { title: 'In Venue', value: 'InVenue' },
];

export const DAYS = [
  { title: 'Monday', value: 'mon' },
  { title: 'Tuesday', value: 'tue' },
  { title: 'Wednesday', value: 'wed' },
  { title: 'Thursday', value: 'thu' },
  { title: 'Friday', value: 'fri' },
  { title: 'Saturday', value: 'sat' },
  { title: 'Sunday', value: 'sun' },
];

/** Pages that can carry SEO metadata + hero images (matches the frontend routes). */
export const PAGE_KEYS = [
  { title: 'Home', value: 'home' },
  { title: 'Eat & Drink', value: 'eat-drink' },
  { title: 'Menu', value: 'menu' },
  { title: 'Beer Garden', value: 'beer-garden' },
  { title: 'Café', value: 'cafe' },
  { title: 'Functions', value: 'functions' },
  { title: 'Gift Cards', value: 'gift-cards' },
  { title: 'Our Story', value: 'our-story' },
  { title: 'Community', value: 'community' },
  { title: 'Gallery', value: 'gallery' },
  { title: "What's On", value: 'whats-on' },
  { title: 'FAQs', value: 'faqs' },
  { title: 'Contact', value: 'contact' },
  { title: 'Book a Table', value: 'book' },
];

/** HH:MM 24-hour validator, shared by hours fields. */
export const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;
