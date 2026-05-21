import type { ReactNode } from 'react'

type SectionPanelProps = {
  eyebrow: string
  title: string
  description: string
  children: ReactNode
  className?: string
}

export function SectionPanel({
  eyebrow,
  title,
  description,
  children,
  className = '',
}: SectionPanelProps) {
  return (
    <section className={`panel ${className}`.trim()}>
      <div className="panel__header">
        <p className="panel__eyebrow">{eyebrow}</p>
        <div>
          <h2 className="panel__title">{title}</h2>
          <p className="panel__description">{description}</p>
        </div>
      </div>
      {children}
    </section>
  )
}