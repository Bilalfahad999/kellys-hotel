import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { HeartIcon } from '@sanity/icons';

/** A community initiative / sponsorship shown on the Community page. */
export const communityInitiative = defineType({
  name: 'communityInitiative',
  title: 'Community initiative',
  type: 'document',
  icon: HeartIcon,
  fields: [
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required().max(240),
    }),
    defineField({
      name: 'icon',
      title: 'Icon',
      type: 'string',
      description: 'Lucide icon name (e.g. trophy, hand-heart, megaphone).',
      options: { list: ['trophy', 'hand-heart', 'megaphone', 'users', 'sparkles', 'heart'] },
      initialValue: 'heart',
    }),
    defineField({ name: 'image', title: 'Image (optional)', type: 'image', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    orderRankField({ type: 'communityInitiative' }),
  ],
  preview: { select: { title: 'title', subtitle: 'icon', media: 'image' } },
});
