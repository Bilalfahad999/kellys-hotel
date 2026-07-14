import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { RestaurantIcon } from '@sanity/icons';
import { MENU_TYPES } from '../constants';

/** A full menu (bistro, kids, drinks, drive-thru…). Owner-managed. */
export const menu = defineType({
  name: 'menu',
  title: 'Menu',
  type: 'document',
  icon: RestaurantIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Menu name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Menu type',
      type: 'string',
      options: { list: MENU_TYPES, layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'active',
      title: 'Show on website',
      type: 'boolean',
      initialValue: true,
    }),
    defineField({
      name: 'intro',
      title: 'Intro text (optional)',
      type: 'text',
      rows: 2,
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [{ type: 'menuSection' }],
      validation: (Rule) => Rule.min(1).error('A menu needs at least one section.'),
    }),
    defineField({
      name: 'disclaimer',
      title: 'Footer disclaimer',
      type: 'text',
      rows: 2,
      initialValue:
        'Menu subject to seasonal change. Please advise staff of any allergies.',
    }),
    orderRankField({ type: 'menu' }),
  ],
  preview: {
    select: { title: 'title', type: 'type', active: 'active', sections: 'sections' },
    prepare({ title, type, active, sections }) {
      const label = MENU_TYPES.find((m) => m.value === type)?.title ?? type;
      return {
        title: `${active ? '' : '⏸ '}${title}`,
        subtitle: `${label} · ${sections?.length ?? 0} sections`,
      };
    },
  },
});
