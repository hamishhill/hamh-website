import { blockContent } from './blockContent'
import { metric } from './metric'
import { page } from './page'
import { post } from './post'
import { profile } from './profile'
import { project } from './project'
import { role } from './role'
import { seo } from './seo'
import { siteSettings } from './siteSettings'
import { skillGroup } from './skillGroup'

export const schemaTypes = [
  profile,
  project,
  role,
  siteSettings,
  metric,
  skillGroup,
  seo,
  blockContent,
  // Archived (kept so existing documents remain readable)
  page,
  post,
]
