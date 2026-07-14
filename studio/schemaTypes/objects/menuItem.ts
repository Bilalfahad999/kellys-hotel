import { defineType, defineField } from 'sanity';
import { DIETARY } from '../constants';

/** A single dish/drink line within a menu section. */
export const menuItem = defineType({
  name: 'menuItem',
  title: 'Menu item',
  type: 'object',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule) => Rule.required().max(80),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      validation: (Rule) => Rule.max(200),
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'string',
      description: 'Include the dollar sign, e.g. $26 or $12 / $18 for sizes.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dietary',
      title: 'Dietary tags',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: DIETARY, layout: 'grid' },
    }),
    defineField({
      name: 'favourite',
      title: 'Family favourite',
      type: 'boolean',
      description: 'Highlights the item with a "Favourite" badge.',
      initialValue: false,
    }),
    defineField({
      name: 'image',
      title: 'Photo (optional)',
      type: 'image',
      options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'price', media: 'image', fav: 'favourite' },
    prepare({ title, subtitle, media, fav }) {
      return { title: `${fav ? '★ ' : ''}${title}`, subtitle, media };
    },
  },
});
