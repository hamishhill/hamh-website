import type { Metric } from '@/sanity/types'

export function MetricGrid({ metrics, label }: { metrics?: Metric[]; label: string }) {
  if (!metrics?.length) return null
  return (
    <ul className="impact reveal" aria-label={label}>
      {metrics.map((m) => (
        <li key={m._key} data-testid="metric">
          <strong>{m.value}</strong>
          <span>{m.label}</span>
        </li>
      ))}
    </ul>
  )
}
