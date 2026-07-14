import { defineType, defineField } from 'sanity';
import { CogIcon } from '@sanity/icons';

/** Global venue details reused across the whole site (singleton). */
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  groups: [
    { name: 'general', title: 'General', default: true },
    { name: 'contact', title: 'Contact & address' },
    { name: 'social', title: 'Social' },
    { name: 'seo', title: 'Default SEO' },
  ],
  fields: [
    defineField({ name: 'title', title: 'Venue name', type: 'string', group: 'general',
      initialValue: "Kelly's Hotel", validation: (Rule) => Rule.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string', group: 'general',
      initialValue: "Cranbourne's local since 1917" }),
    defineField({ name: 'logo', title: 'Logo', type: 'image', group: 'general', options: { hotspot: true } }),

    defineField({ name: 'phone', title: 'Phone', type: 'string', group: 'contact',
      initialValue: '(03) 5996 1004', validation: (Rule) => Rule.required() }),
    defineField({ name: 'email', title: 'Email', type: 'string', group: 'contact',
      validation: (Rule) => Rule.email() }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'object',
      group: 'contact',
      fields: [
        { name: 'street', title: 'Street', type: 'string', initialValue: '38–56 High Street' },
        { name: 'suburb', title: 'Suburb', type: 'string', initialValue: 'Cranbourne' },
        { name: 'state', title: 'State', type: 'string', initialValue: 'VIC' },
        { name: 'postcode', title: 'Postcode', type: 'string', initialValue: '3977' },
      ],
    }),
    defineField({ name: 'mapUrl', title: 'Google Maps link', type: 'url', group: 'contact' }),
    defineField({ name: 'liquorLicence', title: 'Liquor licence number', type: 'string', group: 'contact',
      initialValue: '31909150' }),
    defineField({ name: 'nowBookItUrl', title: 'NowBookIt booking URL', type: 'url', group: 'contact',
      description: 'Where the "Book a Table" flow submits to.' }),

    defineField({ name: 'facebook', title: 'Facebook URL', type: 'url', group: 'social' }),
    defineField({ name: 'instagram', title: 'Instagram URL', type: 'url', group: 'social' }),
    defineField({ name: 'instagramHandle', title: 'Instagram handle', type: 'string', group: 'social',
      initialValue: '@kellyshotel' }),
    defineField({ name: 'tripadvisor', title: 'TripAdvisor URL', type: 'url', group: 'social' }),

    defineField({
      name: 'defaultSeo',
      title: 'Default SEO',
      type: 'seo',
      group: 'seo',
      description: 'Used as a fallback on any page without its own SEO.',
    }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});
