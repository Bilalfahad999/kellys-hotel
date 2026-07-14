import { defineType, defineField } from 'sanity';
import { SearchIcon } from '@sanity/icons';

/**
 * Reusable SEO object. Embed on every page singleton / routable document.
 * Frontend falls back to siteSettings defaults when a field is empty.
 */
export const seo = defineType({
  name: 'seo',
  title: 'SEO & Social',
  type: 'object',
  icon: SearchIcon,
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta title',
      type: 'string',
      description: 'Ideal 50–60 characters. Falls back to the page title if empty.',
      validation: (Rule) => Rule.max(70).warning('Longer than 70 characters may be truncated by Google.'),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta description',
      type: 'text',
      rows: 3,
      description: 'Ideal 140–160 characters.',
      validation: (Rule) =>
        Rule.max(180).warning('Longer than 180 characters may be truncated.'),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social share image',
      type: 'image',
      description: 'Shown when the page is shared (Facebook, etc.). 1200×630 recommended.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'canonicalUrl',
      title: 'Canonical URL override',
      type: 'url',
      description: 'Only set this to point at a different canonical page. Usually leave blank.',
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      description: 'Turn on to keep this page out of Google.',
      initialValue: false,
    }),
  ],
});
