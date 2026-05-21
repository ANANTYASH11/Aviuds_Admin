type MetricCardProps = {
  label: string
  value: string
  delta: string
  description: string
  tone: 'gold' | 'cyan' | 'lime' | 'rose'
}

export function MetricCard({
  label,
  value,
  delta,
  description,
  tone,
}: MetricCardProps) {
  return (
    <article className={`metric-card metric-card--${tone}`}>
      <div className="metric-card__top">
        <span className="metric-card__label">{label}</span>
        <span className="metric-card__delta">{delta}</span>
      </div>
      <div className="metric-card__value">{value}</div>
      <p className="metric-card__description">{description}</p>
    </article>
  )
}