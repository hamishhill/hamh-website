import { defineArrayMember, defineField, defineType } from 'sanity'
import { CogIcon } from '@sanity/icons/Cog'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({ name: 'title', title: 'Site title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'description', title: 'Default meta description', type: 'text', rows: 3 }),
    defineField({
      name: 'navigation',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'navItem',
          fields: [
            defineField({ name: 'label', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'href', title: 'Link', type: 'string', description: 'e.g. /about or https://…', validation: (rule) => rule.required() }),
          ],
        }),
      ],
    }),
    defineField({ name: 'footerText', type: 'string' }),
  ],
})
