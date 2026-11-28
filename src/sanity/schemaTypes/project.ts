import { defineArrayMember, defineField, defineType } from 'sanity'
import { ProjectsIcon } from '@sanity/icons/Projects'
import { orderRankField, orderRankOrdering } from '@sanity/orderable-document-list'

export const PROJECT_CATEGORIES = [
  'GTM AI',
  'Agentic development',
  'Revenue',
  'Data',
  'Operating model',
  'Marketing & Web',
  'Channel & Customer',
] as const

export const project = defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  icon: ProjectsIcon,
  orderings: [orderRankOrdering],
  groups: [
    { name: 'card', title: 'Card', default: true },
    { name: 'detail', title: 'Detail' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    orderRankField({ type: 'project' }),
    defineField({ name: 'title', type: 'string', group: 'card', validation: (rule) => rule.required() }),
    defineField({ name: 'slug', type: 'slug', group: 'card', options: { source: 'title' }, validation: (rule) => rule.required() }),
    defineField({
      name: 'category',
      type: 'string',
      group: 'card',
      options: { list: PROJECT_CATEGORIES.map((c) => ({ title: c, value: c })) },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: 'summary', type: 'text', rows: 3, group: 'card', validation: (rule) => rule.required().max(240) }),
    defineField({ name: 'keyResult', title: 'Key result', type: 'text', rows: 2, group: 'card', validation: (rule) => rule.required().max(240) }),
    defineField({ name: 'problem', title: 'Problem / context', type: 'blockContent', group: 'detail' }),
    defineField({ name: 'approach', title: 'Approach / scope', type: 'blockContent', group: 'detail' }),
    defineField({ name: 'results', type: 'blockContent', group: 'detail' }),
    defineField({ name: 'metrics', type: 'array', group: 'detail', of: [defineArrayMember({ type: 'metric' })], validation: (rule) => rule.max(6) }),
    defineField({ name: 'stack', type: 'array', group: 'detail', of: [defineArrayMember({ type: 'string' })], options: { layout: 'tags' } }),
    defineField({ name: 'role', title: 'Related role', type: 'reference', group: 'detail', to: [{ type: 'role' }] }),
    defineField({ name: 'body', title: 'Additional content', type: 'blockContent', group: 'detail', description: 'Optional extra sections, e.g. the architecture diagram.' }),
    defineField({ name: 'seo', type: 'seo', group: 'seo' }),
  ],
  preview: { select: { title: 'title', subtitle: 'category' } },
})
