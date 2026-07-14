import { defineType, defineField } from 'sanity';

/** A titled group of menu items (e.g. "Bistro Mains", "From the Grill"). */
export const menuSection = defineType({
  name: 'menuSection',
  title: 'Menu section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Section title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'note',
      title: 'Section note (optional)',
      type: 'string',
      description: 'Small print under the heading, e.g. "under 12s".',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [{ type: 'menuItem' }],
      validation: (Rule) => Rule.min(1).error('Add at least one item.'),
    }),
  ],
  preview: {
    select: { title: 'title', items: 'items' },
    prepare({ title, items }) {
      const count = items?.length ?? 0;
      return { title, subtitle: `${count} item${count === 1 ? '' : 's'}` };
    },
  },
});
