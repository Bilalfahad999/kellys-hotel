import { defineType, defineField } from 'sanity';
import { CommentIcon } from '@sanity/icons';
import { REVIEW_SOURCES } from '../constants';

/** A guest review/testimonial. Feature the best ones on the homepage. */
export const review = defineType({
  name: 'review',
  title: 'Review',
  type: 'document',
  icon: CommentIcon,
  fields: [
    defineField({ name: 'author', title: 'Author name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'suburb', title: 'Suburb', type: 'string', placeholder: 'Cranbourne' }),
    defineField({
      name: 'quote',
      title: 'Review text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required().max(400),
    }),
    defineField({
      name: 'rating',
      title: 'Rating (stars)',
      type: 'number',
      options: { list: [1, 2, 3, 4, 5] },
      initialValue: 5,
      validation: (Rule) => Rule.required().min(1).max(5),
    }),
    defineField({
      name: 'source',
      title: 'Source',
      type: 'string',
      options: { list: REVIEW_SOURCES },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'date', title: 'Date', type: 'date', options: { dateFormat: 'ddd D MMM YYYY' } }),
    defineField({ name: 'featured', title: 'Feature on homepage', type: 'boolean', initialValue: false }),
    defineField({
      name: 'approved',
      title: 'Approved for display',
      type: 'boolean',
      description: 'Only approved reviews appear on the website.',
      initialValue: false,
    }),
  ],
  orderings: [
    { title: 'Newest first', name: 'dateDesc', by: [{ field: 'date', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'author', suburb: 'suburb', rating: 'rating', approved: 'approved', featured: 'featured' },
    prepare({ title, suburb, rating, approved, featured }) {
      const stars = '★'.repeat(rating || 0);
      return {
        title: `${featured ? '★ ' : ''}${title}${suburb ? `, ${suburb}` : ''}`,
        subtitle: `${stars}${approved ? '' : ' · pending approval'}`,
      };
    },
  },
});
