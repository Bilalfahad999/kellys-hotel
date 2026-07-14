import { defineCliConfig } from 'sanity/cli';

/**
 * Replace projectId with your real Sanity project id (sanity.io/manage),
 * or set SANITY_STUDIO_PROJECT_ID in the environment.
 */
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'your-project-id',
    dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  },
});
