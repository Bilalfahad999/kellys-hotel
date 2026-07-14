/**
 * Reference GROQ queries for the frontend (web/).
 * Copy these into the web app alongside a Sanity client
 * (`@sanity/client` + `@sanity/image-url`). Kept here as the canonical,
 * relationship-aware source of truth.
 */

// ---- Fragments ----
const IMAGE = `{ "url": asset->url, "alt": alt, "lqip": asset->metadata.lqip, "dimensions": asset->metadata.dimensions }`;
const SEO = `seo{ metaTitle, metaDescription, canonicalUrl, noIndex, "ogImage": ogImage.asset->url }`;

// ---- Site-wide ----
export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  title, tagline, phone, email, address, mapUrl, liquorLicence, nowBookItUrl,
  instagramHandle, facebook, instagram, tripadvisor,
  "logo": logo.asset->url,
  defaultSeo{ metaTitle, metaDescription, "ogImage": ogImage.asset->url }
}`;

export const hoursQuery = `*[_type == "openingHours"][0]{
  summaryLabel,
  regularHours[]{ day, closed, opens, closes },
  // only today + future holiday overrides
  "holidays": holidayHours[date >= now()] | order(date asc){ name, date, closed, opens, closes, note }
}`;

// ---- Menus ----
export const menusQuery = `*[_type == "menu" && active == true] | order(orderRank){
  _id, title, type, intro, disclaimer,
  sections[]{ title, note, items[]{ name, description, price, dietary, favourite, "image": image.asset->url } }
}`;

// ---- Specials (only current) ----
export const activeSpecialsQuery = `*[_type == "special" && active == true
  && (!defined(startDate) || startDate <= now())
  && (!defined(endDate) || endDate >= now())]{
  _id, title, description, price, days, "image": image${IMAGE}
}`;

// ---- Events (upcoming only) ----
export const upcomingEventsQuery = `*[_type == "event"
  && (defined(recurring) || startDateTime >= now())] | order(startDateTime asc){
  _id, title, "slug": slug.current, category, startDateTime, endDateTime, recurring,
  description, bookingUrl, featured, "image": image${IMAGE}
}`;

// ---- Functions ----
export const functionsQuery = `{
  "page": *[_type == "functionsPage"][0]{ eyebrow, heading, intro, packagesNote, responsePromise, ${SEO}, "heroImage": heroImage.asset->url },
  "packages": *[_type == "functionPackage" && active == true] | order(orderRank){ _id, name, availabilityLabel, priceFrom, suitableFor, inclusions, "image": image.asset->url },
  "platters": *[_type == "cateringPlatter" && active == true] | order(orderRank){ _id, name, price, description }
}`;

// ---- Gallery ----
export const galleryQuery = `*[_type == "galleryImage"] | order(orderRank){
  _id, category, alt, featured, "image": image${IMAGE}
}`;

// ---- Hero images by page ----
export const heroByPageQuery = `*[_type == "heroSlide" && page == $page && active == true] | order(orderRank){
  _id, eyebrow, headline, subheadline, videoUrl,
  "image": image${IMAGE}, primaryCta, secondaryCta
}`;

// ---- Reviews (approved) ----
export const approvedReviewsQuery = `*[_type == "review" && approved == true] | order(date desc){
  _id, author, suburb, quote, rating, source, date, featured
}`;

// ---- Community ----
export const communityQuery = `{
  "page": *[_type == "communityPage"][0]{ heading, intro, getInvolvedText, ${SEO}, "heroImage": heroImage.asset->url },
  "initiatives": *[_type == "communityInitiative"] | order(orderRank){ _id, title, description, icon },
  "partners": *[_type == "communityPartner"] | order(orderRank){ _id, name, url, "logo": logo.asset->url }
}`;

// ---- Homepage (dereferences all its featured relationships) ----
export const homepageQuery = `*[_type == "homepage"][0]{
  welcomeEyebrow, welcomeHeading, welcomeBody, "welcomeImage": welcomeImage.asset->url,
  communityStats, newsletterHeading, newsletterBody, autoFeaturedEvents, ${SEO},
  "featuredMenus": featuredMenus[]->{ _id, title, type },
  "featuredSpecials": featuredSpecials[]->{ _id, title, description, price, "image": image.asset->url },
  "featuredReviews": featuredReviews[]->{ _id, author, suburb, quote, rating, source, approved }
}`;

// ---- Per-page SEO (fallback chain handled in the frontend) ----
export const pageSeoQuery = `*[_type == "seoSettings"][0].pages[page == $page][0]{ ${SEO} }`;
