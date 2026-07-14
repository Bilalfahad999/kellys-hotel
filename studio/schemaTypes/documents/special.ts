import { defineType, defineField } from 'sanity';
import { StarIcon } from '@sanity/icons';
import { DAYS } from '../constants';

/** A time-limited or day-of-week special. Auto-hides after its end date. */
export const special = defineType({
  name: 'special',
  title: 'Special',
  type: 'document',
  icon: StarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price (optional)',
      type: 'string',
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text', validation: (Rule) => Rule.required() }],
    }),
    defineField({
      name: 'days',
      title: 'Available days',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: DAYS, layout: 'grid' },
      description: 'Leave empty if available every day.',
    }),
    defineField({
      name: 'active',
      title: 'Active',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'startDate',
      title: 'Start date (optional)',
      type: 'date',
      options: { dateFormat: 'ddd D MMM YYYY' },
    }),
    defineField({
      name: 'endDate',
      title: 'End date (optional)',
      type: 'date',
      options: { dateFormat: 'ddd D MMM YYYY' },
      description: 'The special automatically stops showing after this date.',
      validation: (Rule) =>
        Rule.custom((end, ctx) => {
          const start = (ctx.document as { startDate?: string })?.startDate;
          if (end && start && end < start) return 'End date must be after the start date.';
          return true;
        }),
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'price', media: 'image', active: 'active' },
    prepare({ title, subtitle, media, active }) {
      return { title: `${active ? '' : '⏸ '}${title}`, subtitle, media };
    },
  },
});
