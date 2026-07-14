// Objects (reusable field groups)
import { seo } from './objects/seo';
import { cta } from './objects/cta';
import { blockContent } from './objects/blockContent';
import { hoursDay } from './objects/hoursDay';
import { holidayEntry } from './objects/holidayEntry';
import { menuItem } from './objects/menuItem';
import { menuSection } from './objects/menuSection';

// Documents (collections)
import { menu } from './documents/menu';
import { special } from './documents/special';
import { event } from './documents/event';
import { functionPackage } from './documents/functionPackage';
import { cateringPlatter } from './documents/cateringPlatter';
import { galleryImage } from './documents/galleryImage';
import { heroSlide } from './documents/heroSlide';
import { review } from './documents/review';
import { communityInitiative } from './documents/communityInitiative';
import { communityPartner } from './documents/communityPartner';

// Singletons (edited once)
import { siteSettings } from './singletons/siteSettings';
import { openingHours } from './singletons/openingHours';
import { homepage } from './singletons/homepage';
import { functionsPage } from './singletons/functionsPage';
import { ourStoryPage } from './singletons/ourStoryPage';
import { communityPage } from './singletons/communityPage';
import { seoSettings } from './singletons/seoSettings';

export const schemaTypes = [
  // objects
  seo, cta, blockContent, hoursDay, holidayEntry, menuItem, menuSection,
  // documents
  menu, special, event, functionPackage, cateringPlatter, galleryImage,
  heroSlide, review, communityInitiative, communityPartner,
  // singletons
  siteSettings, openingHours, homepage, functionsPage, ourStoryPage,
  communityPage, seoSettings,
];

/** Document types that are singletons — one editable instance, no create/delete. */
export const SINGLETONS = [
  { id: 'siteSettings', title: 'Site settings' },
  { id: 'openingHours', title: 'Opening & holiday hours' },
  { id: 'homepage', title: 'Homepage' },
  { id: 'functionsPage', title: 'Functions page' },
  { id: 'ourStoryPage', title: 'Our Story page' },
  { id: 'communityPage', title: 'Community page' },
  { id: 'seoSettings', title: 'SEO metadata' },
] as const;

export const SINGLETON_IDS = SINGLETONS.map((s) => s.id);
