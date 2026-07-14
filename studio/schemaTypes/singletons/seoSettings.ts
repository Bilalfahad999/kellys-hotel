import { defineType, defineField } from 'sanity';
import { SearchIcon } from '@sanity/icons';
import { PAGE_KEYS } from '../constants';

/**
 * Per-page SEO metadata (singleton) for pages that don't have their own content
 * document — Eat & Drink, Café, Beer Garden, Gift Cards, Gallery, FAQs, Contact,
 * Book, etc. Pages with their own singleton (Home, Functions, Our Story,
 * Community) use the SEO field on that document instead.
 */
export const seoSettings = defineType({
  name: 'seoSettings',
  title: 'SEO metadata',
  type: 'document',
  icon: SearchIcon,
  fields: [
    defineField({
      name: 'pages',
      title: 'Page SEO',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'pageSeo',
          fields: [
            defineField({
              name: 'page',
              title: 'Page',
              type: 'string',
              options: { list: PAGE_KEYS },
              validation: (Rule) => Rule.required(),
            }),
            defineField({ name: 'seo', title: 'Metadata', type: 'seo' }),
          ],
          preview: {
            select: { page: 'page', title: 'seo.metaTitle' },
            prepare({ page, title }) {
              const label = PAGE_KEYS.find((p) => p.value === page)?.title ?? page;
              return { title: label, subtitle: title || 'No custom title (uses default)' };
            },
          },
        },
      ],
      validation: (Rule) =>
        Rule.custom((rows) => {
          const pages = (rows as { page?: string }[] | undefined)?.map((r) => r.page) ?? [];
          const dupes = pages.filter((p, i) => p && pages.indexOf(p) !== i);
          return dupes.length ? 'Each page can only be listed once.' : true;
        }),
    }),
  ],
  preview: { prepare: () => ({ title: 'SEO metadata' }) },
});
