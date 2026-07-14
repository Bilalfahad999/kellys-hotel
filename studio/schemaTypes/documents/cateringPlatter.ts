import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { PackageIcon } from '@sanity/icons';

/** A catering platter option shown on the Functions page. */
export const cateringPlatter = defineType({
  name: 'cateringPlatter',
  title: 'Catering platter',
  type: 'document',
  icon: PackageIcon,
  fields: [
    defineField({ name: 'name', title: 'Platter name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'price', title: 'Price', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 2,
      description: 'e.g. "Stone-baked pizzas + 3 items · 50 pieces".',
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'active', title: 'Show on website', type: 'boolean', initialValue: true }),
    orderRankField({ type: 'cateringPlatter' }),
  ],
  preview: { select: { title: 'name', subtitle: 'price', active: 'active' },
    prepare: ({ title, subtitle, active }) => ({ title: `${active ? '' : '⏸ '}${title}`, subtitle }) },
});
