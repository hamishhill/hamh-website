import { defineArrayMember, defineField, defineType } from 'sanity'
import { UserIcon } from '@sanity/icons/User'

export const profile = defineType({
  name: 'profile',
  title: 'Profile',
  type: 'document',
  icon: UserIcon,
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'about', title: 'About' },
    { name: 'contact', title: 'Contact' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({ name: 'name', type: 'string', group: 'hero', validation: (rule) => rule.required() }),
    defineField({ name: 'location', type: 'string', group: 'hero' }),
    defineField({ name: 'headline', type: 'string', group: 'hero', description: 'e.g. GTM Technology & AI Leader', validation: (rule) => rule.required() }),
    defineField({ name: 'valueProposition', type: 'text', rows: 3, group: 'hero', validation: (rule) => rule.required().max(240) }),
    defineField({
      name: 'metrics',
      title: 'Headline metrics',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({ type: 'metric' })],
      validation: (rule) => rule.min(4).max(6),
    }),
    defineField({
      name: 'featuredProjects',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })],
      validation: (rule) => rule.max(3).unique(),
    }),
    defineField({ name: 'aboutTeaser', title: 'Home page about teaser', type: 'text', rows: 3, group: 'about' }),
    defineField({ name: 'bio', type: 'blockContent', group: 'about' }),
    defineField({ name: 'skillGroups', type: 'array', group: 'about', of: [defineArrayMember({ type: 'skillGroup' })] }),
    defineField({ name: 'education', type: 'string', group: 'about' }),
    defineField({ name: 'availability', title: 'Availability line', type: 'string', group: 'contact' }),
    defineField({ name: 'email', type: 'string', group: 'contact', validation: (rule) => rule.email() }),
    defineField({ name: 'linkedinUrl', title: 'LinkedIn URL', type: 'url', group: 'contact' }),
    defineField({ name: 'seo', type: 'seo', group: 'seo' }),
  ],
  preview: { select: { title: 'name', subtitle: 'headline' } },
})
