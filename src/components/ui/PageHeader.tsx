import type { ReactNode } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Badge } from './Badge'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  intro: ReactNode
  children?: ReactNode
}

/** Centered hero used at the top of inner pages. */
export function PageHeader({ eyebrow, title, intro, children }: PageHeaderProps) {
  const ref = useScrollReveal<HTMLDivElement>()
  return (
    <section className="pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="reveal text-center">
          <Badge variant="purple" className="mb-4">{eyebrow}</Badge>
          <h1 className="font-[var(--font-display)] text-5xl sm:text-6xl font-extrabold text-[var(--color-text-primary)] mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
            {intro}
          </p>
          {children}
        </div>
      </div>
    </section>
  )
}
