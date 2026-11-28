import { defineField, defineType } from 'sanity'

export const metric = defineType({
  name: 'metric',
  title: 'Metric',
  type: 'object',
  fields: [
    defineField({ name: 'value', type: 'string', description: 'e.g. 87, $500K+, $25M → $45M', validation: (rule) => rule.required().max(24) }),
    defineField({ name: 'label', type: 'string', description: 'What the number means', validation: (rule) => rule.required().max(120) }),
  ],
  preview: { select: { title: 'value', subtitle: 'label' } },
})
