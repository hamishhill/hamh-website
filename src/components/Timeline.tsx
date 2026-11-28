import { roleYears, type Role } from '@/sanity/types'

export function Timeline({ roles }: { roles: Role[] }) {
  if (!roles.length) return null
  return (
    <ol className="timeline">
      {roles.map((r) => (
        <li key={r._id} data-testid="timeline-item" data-start={r.startYear}>
          <div className="yrs">{roleYears(r)}</div>
          <div>
            <h3>{r.company}</h3>
            <div className="role">{r.title}</div>
            {r.blurb && <p>{r.blurb}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}
