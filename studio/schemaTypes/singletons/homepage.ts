import { defineType, defineField } from 'sanity';
import { HomeIcon } from '@sanity/icons';

/** Homepage content & section curation (singleton). References other documents. */
export const homepage = defineType({
  name: 'homepage',
  title: 'Homepage',
  type: 'document',
  icon: HomeIcon,
  groups: [
    { name: 'welcome', title: 'Welcome', default: true },
    { name: 'featured', title: 'Featured content' },
    { name: 'community', title: 'Community & social' },
    { name: 'newsletter', title: 'Newsletter' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    // Hero is pulled from Hero Images where page = "home"; no field needed here.
    defineField({ name: 'welcomeEyebrow', title: 'Welcome eyebrow', type: 'string', group: 'welcome',
      initialValue: "Welcome to Kelly's" }),
    defineField({ name: 'welcomeHeading', title: 'Welcome heading', type: 'string', group: 'welcome',
      validation: (Rule) => Rule.required() }),
    defineField({ name: 'welcomeBody', title: 'Welcome body', type: 'blockContent', group: 'welcome' }),
    defineField({ name: 'welcomeImage', title: 'Welcome image', type: 'image', group: 'welcome',
      options: { hotspot: true }, fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),

    defineField({
      name: 'featuredMenus',
      title: 'Featured menus',
      type: 'array',
      group: 'featured',
      of: [{ type: 'reference', to: [{ type: 'menu' }] }],
      validation: (Rule) => Rule.max(4).unique(),
    }),
    defineField({
      name: 'featuredSpecials',
      title: 'Featured specials',
      type: 'array',
      group: 'featured',
      of: [{ type: 'reference', to: [{ type: 'special' }] }],
      validation: (Rule) => Rule.max(3).unique(),
    }),
    defineField({
      name: 'featuredReviews',
      title: 'Featured reviews',
      type: 'array',
      group: 'featured',
      description: 'Only approved reviews will display.',
      of: [{ type: 'reference', to: [{ type: 'review' }] }],
      validation: (Rule) => Rule.max(6).unique(),
    }),
    defineField({
      name: 'autoFeaturedEvents',
      title: 'Auto-show upcoming events',
      type: 'boolean',
      group: 'featured',
      description: 'When on, the "What\'s On" strip pulls the next upcoming events automatically.',
      initialValue: true,
    }),

    defineField({
      name: 'communityStats',
      title: 'Community stats',
      type: 'array',
      group: 'community',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'value', title: 'Number', type: 'number', validation: (Rule) => Rule.required() },
            { name: 'suffix', title: 'Suffix', type: 'string', description: 'e.g. "+", " yrs"' },
            { name: 'label', title: 'Label', type: 'string', validation: (Rule) => Rule.required() },
          ],
          preview: { select: { value: 'value', suffix: 'suffix', label: 'label' },
            prepare: ({ value, suffix, label }) => ({ title: `${value}${suffix ?? ''}`, subtitle: label }) },
        },
      ],
      validation: (Rule) => Rule.max(4),
    }),

    defineField({ name: 'newsletterHeading', title: 'Newsletter heading', type: 'string', group: 'newsletter',
      initialValue: 'Specials, events & a little something for your birthday' }),
    defineField({ name: 'newsletterBody', title: 'Newsletter body', type: 'string', group: 'newsletter' }),

    defineField({ name: 'seo', title: 'SEO', type: 'seo', group: 'seo' }),
  ],
  preview: { prepare: () => ({ title: 'Homepage' }) },
});
