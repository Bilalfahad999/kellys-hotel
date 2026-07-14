import { defineType, defineField } from 'sanity';
import { ClockIcon } from '@sanity/icons';
import { DAYS } from '../constants';

/** Regular weekly hours + holiday overrides (singleton). Powers hours everywhere. */
export const openingHours = defineType({
  name: 'openingHours',
  title: 'Opening & holiday hours',
  type: 'document',
  icon: ClockIcon,
  groups: [
    { name: 'regular', title: 'Regular hours', default: true },
    { name: 'holiday', title: 'Holiday hours' },
  ],
  fields: [
    defineField({
      name: 'summaryLabel',
      title: 'Short summary',
      type: 'string',
      group: 'regular',
      description: 'Plain-English line for the footer, e.g. "Open 7 days · 10am till late".',
      initialValue: 'Open 7 days · 10am till late',
    }),
    defineField({
      name: 'regularHours',
      title: 'Weekly hours',
      type: 'array',
      group: 'regular',
      of: [{ type: 'hoursDay' }],
      validation: (Rule) =>
        Rule.max(7).custom((rows) => {
          const days = (rows as { day?: string }[] | undefined)?.map((r) => r.day) ?? [];
          const dupes = days.filter((d, i) => d && days.indexOf(d) !== i);
          return dupes.length ? 'Each day can only appear once.' : true;
        }),
      initialValue: DAYS.map((d) => ({ _type: 'hoursDay', day: d.value, opens: '10:00', closes: '04:00', closed: false })),
    }),
    defineField({
      name: 'holidayHours',
      title: 'Holiday & public-holiday hours',
      type: 'array',
      group: 'holiday',
      description: 'Overrides for specific dates. Past dates can be cleared out safely.',
      of: [{ type: 'holidayEntry' }],
      validation: (Rule) =>
        Rule.custom((rows) => {
          const dates = (rows as { date?: string }[] | undefined)?.map((r) => r.date) ?? [];
          const dupes = dates.filter((d, i) => d && dates.indexOf(d) !== i);
          return dupes.length ? 'You have two entries for the same date.' : true;
        }),
    }),
  ],
  preview: { prepare: () => ({ title: 'Opening & holiday hours' }) },
});
