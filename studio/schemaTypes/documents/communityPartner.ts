import { defineType, defineField } from 'sanity';
import { orderRankField } from '@sanity/orderable-document-list';
import { UsersIcon } from '@sanity/icons';

/** A sponsored/partner local club shown as a logo or name on the Community page. */
export const communityPartner = defineType({
  name: 'communityPartner',
  title: 'Community partner',
  type: 'document',
  icon: UsersIcon,
  fields: [
    defineField({ name: 'name', title: 'Partner / club name', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'logo', title: 'Logo (optional)', type: 'image', options: { hotspot: true },
      fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({ name: 'url', title: 'Website (optional)', type: 'url',
      validation: (Rule) => Rule.uri({ scheme: ['http', 'https'] }) }),
    orderRankField({ type: 'communityPartner' }),
  ],
  preview: { select: { title: 'name', media: 'logo' } },
});
