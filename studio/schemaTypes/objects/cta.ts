import { defineType, defineField } from 'sanity';

/** Call-to-action button used in hero slides and homepage sections. */
export const cta = defineType({
  name: 'cta',
  title: 'Button',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Button label',
      type: 'string',
      validation: (Rule) => Rule.required().max(30),
    }),
    defineField({
      name: 'linkType',
      title: 'Link to',
      type: 'string',
      options: {
        list: [
          { title: 'A page on the site', value: 'internal' },
          { title: 'An external web address', value: 'external' },
          { title: 'Phone number', value: 'tel' },
        ],
        layout: 'radio',
      },
      initialValue: 'internal',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'internalPath',
      title: 'Site page',
      type: 'string',
      description: 'e.g. /book, /functions, /menu',
      hidden: ({ parent }) => parent?.linkType !== 'internal',
      validation: (Rule) =>
        Rule.custom((val, ctx) =>
          (ctx.parent as { linkType?: string })?.linkType === 'internal' && !val
            ? 'Choose a page path'
            : true,
        ),
    }),
    defineField({
      name: 'href',
      title: 'Web address / phone',
      type: 'string',
      hidden: ({ parent }) => parent?.linkType === 'internal',
      validation: (Rule) =>
        Rule.custom((val, ctx) => {
          const t = (ctx.parent as { linkType?: string })?.linkType;
          return (t === 'external' || t === 'tel') && !val ? 'Enter a destination' : true;
        }),
    }),
    defineField({
      name: 'style',
      title: 'Style',
      type: 'string',
      options: {
        list: [
          { title: 'Primary (green)', value: 'primary' },
          { title: 'Gold', value: 'gold' },
          { title: 'Outline', value: 'outline' },
        ],
      },
      initialValue: 'primary',
    }),
  ],
});
