import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes, SINGLETON_IDS } from './schemaTypes';
import { deskStructure } from './structure/deskStructure';

/**
 * Kelly's Hotel Studio config.
 * - Custom desk structure (owner-friendly grouping + drag-to-order lists)
 * - Singletons locked: cannot be duplicated/deleted, and are hidden from the
 *   global "＋ Create" menu so there's only ever one of each.
 * - Vision tool for testing GROQ during development.
 */
export default defineConfig({
  name: 'default',
  title: "Kelly's Hotel",

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({ structure: deskStructure }),
    visionTool({ defaultApiVersion: '2024-01-01' }),
  ],

  schema: {
    types: schemaTypes,
    // Hide singletons from the global "new document" menu.
    templates: (templates) =>
      templates.filter(({ schemaType }) => !SINGLETON_IDS.includes(schemaType as never)),
  },

  document: {
    // Remove create/duplicate/delete actions for singleton documents.
    actions: (input, { schemaType }) =>
      SINGLETON_IDS.includes(schemaType as never)
        ? input.filter(({ action }) =>
            action && ['publish', 'discardChanges', 'restore'].includes(action),
          )
        : input,
  },
});
