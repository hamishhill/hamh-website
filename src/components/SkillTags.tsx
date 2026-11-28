import type { SkillGroup } from '@/sanity/types'

export function SkillTags({ groups }: { groups?: SkillGroup[] }) {
  if (!groups?.length) return null
  return (
    <div className="skills">
      {groups.map((g) => (
        <div key={g._key} data-testid="skill-group">
          <h3>{g.title}</h3>
          <ul className="tags">
            {g.skills?.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
