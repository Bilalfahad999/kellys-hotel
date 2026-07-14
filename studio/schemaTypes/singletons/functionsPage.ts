import { defineType, defineField } from 'sanity';
import { UsersIcon } from '@sanity/icons';

/**
 * Functions page content (singleton). The packages and platters themselves are
 * managed as their own documents and shown automatically; this holds the framing
 * copy, enquiry settings and SEO.
 */
export const functionsPage = defineType({
  name: 'functionsPage',
  title: 'Functions page',
  type: 'document',
  icon: UsersIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'enquiry', title: 'Enquiry' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string', group: 'content',
      initialValue: 'Functions & Events' }),
    defineField({ name: 'heading', title: 'Heading', type: 'string', group: 'content',
      initialValue: 'Trusted for celebrations since 1917', validation: (Rule) => Rule.required() }),
    defineField({ name: 'intro', title: 'Intro', type: 'text', rows: 3, group: 'content' }),
    defineField({ name: 'heroImage', title: 'Hero image', type: 'image', group: 'content',
      options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
    defineField({ name: 'packagesNote', title: 'Packages note', type: 'string', group: 'content',
      description: 'Small print under the packages, e.g. add-ons / ID policy.' }),

    defineField({ name: 'enquiryRecipients', title: 'Enquiry notification emails', type: 'array', group: 'enquiry',
      of: [{ type: 'string' }], description: 'Where new function enquiries are emailed (Deb, Peter…).',
      validation: (Rule) => Rule.unique() }),
    defineField({ name: 'responsePromise', title: 'Response promise', type: 'string', group: 'enquiry',
      initialValue: "We'll call you back within one business day." }),

    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Functions page' }) },
});
