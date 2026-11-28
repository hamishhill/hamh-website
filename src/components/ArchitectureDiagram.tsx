const PHASES = [
  { name: 'Specify', agent: 'Spec Writer', out: 'spec.md', gate: 'Gate A: spec approved' },
  { name: 'Plan', agent: 'Solution + Content Architects', out: 'plan.md, tasks.md', gate: 'Gate B: plan approved' },
  { name: 'Build', agent: 'Implementer, Test Engineer, Content Writer', out: 'PR + Vercel preview', gate: '' },
  { name: 'Verify', agent: 'Code Reviewer, QA Verifier', out: 'ci + e2e checks, qa.md', gate: 'Gate C: merge · Gate D: publish content' },
  { name: 'Release', agent: 'Release Monitor, Site Auditor', out: 'Production on Vercel', gate: '' },
]

/** Spec-driven, multi-agent development flow. Drawn in code; text lives in Sanity around it. */
export function ArchitectureDiagram({ caption }: { caption?: string }) {
  const w = 1000
  const boxW = 168
  const gap = (w - PHASES.length * boxW) / (PHASES.length - 1)
  return (
    <figure className="diagram" data-testid="architecture-diagram">
      <svg viewBox={`0 0 ${w} 250`} role="img" aria-labelledby="arch-title arch-desc">
        <title id="arch-title">Spec-driven, multi-agent development flow</title>
        <desc id="arch-desc">
          Five phases from left to right, Specify, Plan, Build, Verify and Release, each run by named AI agents, with human approval gates
          between them.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
          </marker>
        </defs>
        <g fontFamily="var(--font-sans)" fill="var(--ink)">
          {PHASES.map((p, i) => {
            const x = i * (boxW + gap)
            return (
              <g key={p.name}>
                <rect x={x} y={40} width={boxW} height={110} rx={12} fill="var(--bg)" stroke="var(--accent)" strokeWidth={2} />
                <text x={x + boxW / 2} y={72} textAnchor="middle" fontSize={20} fontWeight={600} fill="var(--accent)">
                  {i + 1}. {p.name}
                </text>
                {p.agent.split(', ').map((line, j) => (
                  <text key={line} x={x + boxW / 2} y={98 + j * 18} textAnchor="middle" fontSize={13}>
                    {line}
                  </text>
                ))}
                <text x={x + boxW / 2} y={175} textAnchor="middle" fontSize={12} fill="var(--mute)">
                  {p.out}
                </text>
                {i < PHASES.length - 1 && (
                  <line
                    x1={x + boxW + 4}
                    y1={95}
                    x2={x + boxW + gap - 6}
                    y2={95}
                    stroke="var(--mute)"
                    strokeWidth={2}
                    markerEnd="url(#arrow)"
                    style={{ color: 'var(--mute)' }}
                  />
                )}
                {p.gate && (
                  <text x={x + boxW / 2} y={215} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--accent)">
                    {p.gate.split(' · ')[0]}
                  </text>
                )}
                {p.gate.includes(' · ') && (
                  <text x={x + boxW / 2} y={232} textAnchor="middle" fontSize={12} fontWeight={600} fill="var(--accent)">
                    {p.gate.split(' · ')[1]}
                  </text>
                )}
              </g>
            )
          })}
          <text x={0} y={20} fontSize={13} fill="var(--mute)">
            GitHub (specs, PRs, checks) · Vercel (previews, production) · Sanity (content) · Claude Code (agents)
          </text>
        </g>
      </svg>
      {caption && <figcaption>{caption}</figcaption>}
      <details data-testid="diagram-text">
        <summary>Diagram as text</summary>
        <ol>
          {PHASES.map((p) => (
            <li key={p.name}>
              <strong>{p.name}</strong>: {p.agent}. Output: {p.out}.{p.gate && ` ${p.gate}.`}
            </li>
          ))}
        </ol>
      </details>
    </figure>
  )
}
