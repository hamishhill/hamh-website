import { defineField, defineType } from 'sanity'
import { CaseIcon } from '@sanity/icons/Case'

export const role = defineType({
  name: 'role',
  title: 'Role',
  type: 'document',
  icon: CaseIcon,
  fields: [
    defineField({ name: 'company', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'title', title: 'Job title', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'startYear', type: 'number', validation: (rule) => rule.required().integer().min(1980).max(2100) }),
    defineField({ name: 'endYear', type: 'number', description: 'Leave empty for a current role', validation: (rule) => rule.integer().min(1980).max(2100) }),
    defineField({ name: 'blurb', title: 'One-line impact', type: 'text', rows: 3, validation: (rule) => rule.required().max(280) }),
  ],
  orderings: [{ title: 'Newest first', name: 'startYearDesc', by: [{ field: 'startYear', direction: 'desc' }] }],
  preview: {
    select: { company: 'company', title: 'title', start: 'startYear', end: 'endYear' },
    prepare: ({ company, title, start, end }) => ({ title: `${company}: ${title}`, subtitle: `${start ?? ''} – ${end ?? 'Present'}` }),
  },
})
