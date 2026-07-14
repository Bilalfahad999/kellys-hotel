import { defineType, defineField } from 'sanity';
import { HeartIcon } from '@sanity/icons';

/**
 * Community page framing (singleton). Initiatives and partners are their own
 * documents shown automatically; this holds the intro, stats and SEO.
 */
export const communityPage = defineType({
  name: 'communityPage',
  title: 'Community page',
  type: 'document',
  icon: HeartIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', group: 'content',
      initialValue: 'More than a pub — a part of the town', validation: (Rule) => Rule.required() }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 3, group: 'content' }),
    defineField({ name: 'heroImage', title: 'Hero image', type: 'image', group: 'content',
      options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({
      name: 'getInvolvedText',
      title: '"Get involved" text',
      type: 'text',
      rows: 2,
      group: 'content',
    }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Community page' }) },
});
