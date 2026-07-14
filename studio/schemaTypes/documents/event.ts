import { defineType, defineField } from 'sanity';
import { CalendarIcon } from '@sanity/icons';
import { EVENT_CATEGORIES } from '../constants';

/** A What's On event. Sorted by date on the frontend; past events filtered out. */
export const event = defineType({
  name: 'event',
  title: 'Event',
  type: 'document',
  icon: CalendarIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Event title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: EVENT_CATEGORIES },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'startDateTime',
      title: 'Date & start time',
      type: 'datetime',
      options: { dateFormat: 'ddd D MMM YYYY', timeFormat: 'h:mm a' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'endDateTime',
      title: 'End (optional)',
      type: 'datetime',
      validation: (Rule) =>
        Rule.custom((end, ctx) => {
          const start = (ctx.document as { startDateTime?: string })?.startDateTime;
          if (end && start && end < start) return 'End must be after the start.';
          return true;
        }),
    }),
    defineField({
      name: 'recurring',
      title: 'Recurring label (optional)',
      type: 'string',
      description: 'e.g. "Every Wednesday" — shown instead of a one-off date when set.',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(280),
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text', validation: (Rule) => Rule.required() }],
    }),
    defineField({
      name: 'bookingUrl',
      title: 'Booking / tickets link (optional)',
      type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({
      name: 'featured',
      title: 'Feature on homepage',
      type: 'boolean',
      initialValue: false,
    }),
  ],
  orderings: [
    { title: 'Date (soonest first)', name: 'dateAsc', by: [{ field: 'startDateTime', direction: 'asc' }] },
    { title: 'Date (newest first)', name: 'dateDesc', by: [{ field: 'startDateTime', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', date: 'startDateTime', recurring: 'recurring', media: 'image', cat: 'category' },
    prepare({ title, date, recurring, media, cat }) {
      const when = recurring || (date ? new Date(date).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' }) : 'No date');
      return { title, subtitle: `${cat ?? ''} · ${when}`, media };
    },
  },
});
