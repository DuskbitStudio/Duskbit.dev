import type { ReactNode } from 'react'
import { useInView } from '../hooks/useInView'
import './Section.css'

interface SectionProps {
  id: string
  index: number
  title: string
  en: string
  children: ReactNode
}

export function Section({ id, index, title, en, children }: SectionProps) {
  const { ref, inView } = useInView<HTMLElement>(0.08)

  return (
    <section
      className={`section wrap${inView ? ' is-in' : ''}`}
      id={id}
      aria-labelledby={`${id}-title`}
      ref={ref}
    >
      <div className="sect-head">
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="mono" lang="en">{en}</span>
        <span className="sect-index mono">[ 0{index} ]</span>
      </div>
      {children}
    </section>
  )
}
