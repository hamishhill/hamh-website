import { defineArrayMember, defineField, defineType } from 'sanity'
import { ImageIcon } from '@sanity/icons/Image'

export const blockContent = defineType({
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [
        { title: 'Normal', value: 'normal' },
        { title: 'Heading 2', value: 'h2' },
        { title: 'Heading 3', value: 'h3' },
        { title: 'Quote', value: 'blockquote' },
      ],
      marks: {
        annotations: [
          {
            name: 'link',
            type: 'object',
            title: 'Link',
            fields: [{ name: 'href', type: 'url', title: 'URL', validation: (rule) => rule.uri({ allowRelative: true, scheme: ['http', 'https', 'mailto'] }) }],
          },
        ],
      },
    }),
    defineArrayMember({
      name: 'architectureDiagram',
      title: 'Architecture diagram',
      type: 'object',
      icon: ImageIcon,
      description: 'Inserts the agentic development flow diagram (drawn in code).',
      fields: [defineField({ name: 'caption', type: 'string' })],
      preview: { select: { title: 'caption' }, prepare: ({ title }) => ({ title: 'Architecture diagram', subtitle: title }) },
    }),
  ],
})
