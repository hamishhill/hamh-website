import { defineField, defineType } from 'sanity'
import { DocumentIcon } from '@sanity/icons/Document'

export const page = defineType({
  name: 'page',
  type: 'document',
  icon: DocumentIcon,
  fields: [
    defineField({ name: 'title', type: 'string', validation: (rule) => rule.required() }),
    defineField({
      name: 'slug',
      type: 'slug',
      description: 'Use "home" for the homepage.',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'heading', type: 'string', description: 'Main headline shown at the top of the page' }),
    defineField({ name: 'intro', type: 'text', rows: 3 }),
    defineField({ name: 'body', type: 'blockContent' }),
    defineField({ name: 'seo', type: 'seo' }),
  ],
})
