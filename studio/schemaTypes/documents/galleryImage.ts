import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { ImageIcon } from '@sanity/icons';
import { GALLERY_CATEGORIES } from '../constants';

/** A single gallery photo. Drag to reorder; filtered by category on the site. */
export const galleryImage = defineType({
  name: 'galleryImage',
  title: 'Gallery image',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'alt',
      title: 'Alt text',
      type: 'string',
      description: 'Describe the photo for accessibility & SEO.',
      validation: (Rule) => Rule.required().error('Alt text is required on every image.'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: { list: GALLERY_CATEGORIES, layout: 'radio' },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: 'featured', title: 'Feature (homepage/hero galleries)', type: 'boolean', initialValue: false }),
    orderRankField({ type: 'galleryImage' }),
  ],
  preview: {
    select: { title: 'alt', subtitle: 'category', media: 'image' },
    prepare: ({ title, subtitle, media }) => ({ title: title || '(no alt text)', subtitle, media }),
  },
});
