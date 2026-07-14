import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { UsersIcon } from '@sanity/icons';
import { FUNCTION_OCCASIONS } from '../constants';

/** A bookable function package (e.g. Weekend Celebration, Weeknight Function). */
export const functionPackage = defineType({
  name: 'functionPackage',
  title: 'Function package',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'name', title: 'Package name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'availabilityLabel',
      title: 'Availability label',
      type: 'string',
      description: 'e.g. "Fri–Sun" or "Mon–Thu".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceFrom',
      title: 'Price',
      type: 'string',
      description: 'e.g. $2,500 or "From $1,400".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'suitableFor',
      title: 'Suitable for',
      type: 'array',
      of: [{ type: 'string' }],
      options: { list: FUNCTION_OCCASIONS, layout: 'grid' },
    }),
    defineField({
      name: 'inclusions',
      title: "What's included",
      type: 'array',
      of: [{ type: 'string' }],
      validation: (Rule) => Rule.min(1).error('Add at least one inclusion.'),
    }),
    defineField({ name: 'image', title: 'Image', type: 'image', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({ name: 'active', title: 'Show on website', type: 'boolean', initialValue: true }),
    orderRankField({ type: 'functionPackage' }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'priceFrom', media: 'image', active: 'active' },
    prepare: ({ title, subtitle, media, active }) => ({ title: `${active ? '' : '⏸ '}${title}`, subtitle, media }),
  },
});
