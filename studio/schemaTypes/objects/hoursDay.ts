import { defineType, defineField } from 'sanity';
import { DAYS, TIME_REGEX } from '../constants';

/** One row of regular weekly trading hours. */
export const hoursDay = defineType({
  name: 'hoursDay',
  title: 'Day',
  type: 'object',
  fields: [
    defineField({
      name: 'day',
      title: 'Day',
      type: 'string',
      options: { list: DAYS },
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
      placeholder: '10:00',
      hidden: ({ parent }) => parent?.closed,
      validation: (Rule) =>
        Rule.custom((val, ctx) => {
          if ((ctx.parent as { closed?: boolean })?.closed) return true;
          if (!val) return 'Enter an opening time';
          return TIME_REGEX.test(val) ? true : 'Use 24-hour HH:MM, e.g. 10:00';
        }),
    }),
    defineField({
      name: 'closes',
      title: 'Closes',
      type: 'string',
      placeholder: '04:00',
      description: 'Times after midnight (e.g. 04:00) are treated as the next morning.',
      hidden: ({ parent }) => parent?.closed,
      validation: (Rule) =>
        Rule.custom((val, ctx) => {
          if ((ctx.parent as { closed?: boolean })?.closed) return true;
          if (!val) return 'Enter a closing time';
          return TIME_REGEX.test(val) ? true : 'Use 24-hour HH:MM, e.g. 04:00';
        }),
    }),
  ],
  preview: {
    select: { day: 'day', closed: 'closed', opens: 'opens', closes: 'closes' },
    prepare({ day, closed, opens, closes }) {
      const label = DAYS.find((d) => d.value === day)?.title ?? day;
      return { title: label, subtitle: closed ? 'Closed' : `${opens ?? '—'} – ${closes ?? '—'}` };
    },
  },
});
