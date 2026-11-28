import { defineQuery } from 'next-sanity'

export const SETTINGS_QUERY = defineQuery(`
  *[_type == "siteSettings"][0]{
    title,
    description
  }
`)

const PROJECT_CARD = `
  _id,
  title,
  "slug": slug.current,
  category,
  summary,
  keyResult
`

export const PROFILE_QUERY = defineQuery(`
  *[_type == "profile" && _id == "profile"][0]{
    name,
    location,
    headline,
    valueProposition,
    metrics[]{ _key, value, label },
    "featuredProjects": featuredProjects[]->{ ${PROJECT_CARD} },
    aboutTeaser,
    bio,
    skillGroups[]{ _key, title, skills },
    education,
    availability,
    email,
    linkedinUrl,
    seo
  }
`)

export const PROJECTS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)] | order(orderRank asc){ ${PROJECT_CARD} }
`)

export const PROJECT_QUERY = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    ${PROJECT_CARD},
    orderRank,
    problem,
    approach,
    results,
    metrics[]{ _key, value, label },
    stack,
    "role": role->{ company, title, startYear, endYear },
    body,
    seo,
    "prev": *[_type == "project" && defined(slug.current) && orderRank < ^.orderRank] | order(orderRank desc)[0]{ title, "slug": slug.current },
    "next": *[_type == "project" && defined(slug.current) && orderRank > ^.orderRank] | order(orderRank asc)[0]{ title, "slug": slug.current }
  }
`)

export const PROJECT_SLUGS_QUERY = defineQuery(`
  *[_type == "project" && defined(slug.current)]{ "slug": slug.current }
`)

export const ROLES_QUERY = defineQuery(`
  *[_type == "role"] | order(startYear desc){ _id, company, title, startYear, endYear, blurb }
`)
