import { defineCliConfig } from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'or0k2x89',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  },
})
