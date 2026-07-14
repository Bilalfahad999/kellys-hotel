import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { PanelLeftIcon } from '@sanity/icons';
import { PAGE_KEYS } from '../constants';

/** A hero image/slide. Assign to a page; the homepage hero can also play video. */
export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero image',
  type: 'document',
  icon: PanelLeftIcon,
  fields: [
    defineField({
      name: 'internalTitle',
      title: 'Internal name',
      type: 'string',
      description: 'For your reference only — not shown on the site.',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'page',
      title: 'Used on page',
      type: 'string',
      options: { list: PAGE_KEYS },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'image',
      title: 'Background image',
      type: 'image',
      options: { hotspot: true },
      description: 'High-res, landscape. Also used as the video poster on the homepage.',
      validation: (Rule) => Rule.required(),
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }],
    }),
    defineField({
      name: 'videoUrl',
      title: 'Background video URL (homepage only, optional)',
      type: 'url',
      description: 'MP4 URL. Falls back to the image if empty or on reduced-motion.',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }),
    }),
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', description: 'Small line above the headline.' }),
    defineField({ name: 'headline', title: 'Headline', type: 'string', validation: (Rule) => Rule.required().max(90) }),
    defineField({ name: 'subheadline', title: 'Sub-headline', type: 'text', rows: 2, validation: (Rule) => Rule.max(180) }),
    defineField({ name: 'primaryCta', title: 'Primary button', type: 'cta' }),
    defineField({ name: 'secondaryCta', title: 'Secondary button', type: 'cta' }),
    defineField({ name: 'active', title: 'Active', type: 'boolean', initialValue: true }),
    orderRankField({ type: 'heroSlide' }),
  ],
  preview: {
    select: { title: 'headline', page: 'page', media: 'image', active: 'active' },
    prepare({ title, page, media, active }) {
      const label = PAGE_KEYS.find((p) => p.value === page)?.title ?? page;
      return { title: `${active ? '' : '⏸ '}${title}`, subtitle: label, media };
    },
  },
});
