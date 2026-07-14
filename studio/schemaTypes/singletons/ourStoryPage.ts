import { defineType, defineField } from 'sanity';
import { BookIcon } from '@sanity/icons';

/** Our Story page: heritage narrative, timeline milestones, values (singleton). */
export const ourStoryPage = defineType({
  name: 'ourStoryPage',
  title: 'Our Story page',
  type: 'document',
  icon: BookIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'timeline', title: 'Timeline' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'heading', title: 'Heading', type: 'string', group: 'content',
      initialValue: 'A hundred years of welcome', validation: (Rule) => Rule.required() }),
    defineField({ name: 'body', title: 'Story', type: 'blockContent', group: 'content' }),
    defineField({ name: 'pullQuote', title: 'Pull quote', type: 'text', rows: 2, group: 'content' }),
    defineField({ name: 'pullQuoteAttribution', title: 'Quote attribution', type: 'string', group: 'content' }),
    defineField({ name: 'image', title: 'Feature image', type: 'image', group: 'content',
      options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),

    defineField({
      name: 'timeline',
      title: 'Timeline milestones',
      type: 'array',
      group: 'timeline',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'year', title: 'Year / label', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'title', title: 'Milestone title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'text', title: 'Description', type: 'text', rows: 2 },
          ],
          preview: { select: { title: 'year', subtitle: 'title' } },
        },
      ],
      validation: (Rule) => Rule.max(8),
    }),

    defineField({
      name: 'values',
      title: 'Values',
      type: 'array',
      group: 'content',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'icon', title: 'Icon', type: 'string',
              options: { list: ['users', 'hand-heart', 'sparkles', 'heart'] } },
            { name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() },
            { name: 'text', title: 'Text', type: 'text', rows: 2 },
          ],
          preview: { select: { title: 'title' } },
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),

    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Our Story page' }) },
});
