import { defineType, defineField } from 'sanity';
import { TIME_REGEX } from '../constants';

/** A single holiday / public-holiday override to the regular hours. */
export const holidayEntry = defineType({
  name: 'holidayEntry',
  title: 'Holiday hours',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Occasion',
      type: 'string',
      placeholder: 'Christmas Day, Melbourne Cup…',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      options: { dateFormat: 'ddd D MMM YYYY' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'closed',
      title: 'Closed all day',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'opens',
      title: 'Opens',
      type: 'string',
      hidden: ({ parent }) => parent?.closed,
      validation: (Rule) =>
        Rule.custom((val, ctx) => {
          if ((ctx.parent as { closed?: boolean })?.closed) return true;
          return val && TIME_REGEX.test(val) ? true : 'Use 24-hour HH:MM';
        }),
    }),
    defineField({
      name: 'closes',
      title: 'Closes',
      type: 'string',
      hidden: ({ parent }) => parent?.closed,
      validation: (Rule) =>
        Rule.custom((val, ctx) => {
          if ((ctx.parent as { closed?: boolean })?.closed) return true;
          return val && TIME_REGEX.test(val) ? true : 'Use 24-hour HH:MM';
        }),
    }),
    defineField({
      name: 'note',
      title: 'Public note (optional)',
      type: 'string',
      description: 'Shown to guests, e.g. "Kitchen closes 9pm".',
    }),
  ],
  preview: {
    select: { name: 'name', date: 'date', closed: 'closed', opens: 'opens', closes: 'closes' },
    prepare({ name, date, closed, opens, closes }) {
      return {
        title: `${name} — ${date ?? ''}`,
        subtitle: closed ? 'Closed' : `${opens ?? '—'} – ${closes ?? '—'}`,
      };
    },
  },
});
