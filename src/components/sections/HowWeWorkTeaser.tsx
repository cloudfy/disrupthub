import { Link } from 'react-router-dom'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Badge } from '@/components/ui/Badge'

const MODELS = [
  { name: 'Lead', text: 'We run the project end to end.' },
  { name: 'Assist', text: 'Your team leads; we provide specialists.' },
  { name: 'Hybrid', text: 'Shared ownership, defined per workstream.' },
]

const INDUSTRIES = ['Media', 'Software and IT', 'Fintech']

export function HowWeWorkTeaser() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal grid lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <div>
            <Badge variant="gray" className="mb-4">How we work</Badge>
            <h2 className="font-[var(--font-display)] text-4xl font-extrabold text-[var(--color-text-primary)] mb-4 leading-tight">
              Lead, assist or hybrid.
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
              You choose how much we own. Every engagement leaves documented artifacts your team keeps.
            </p>
            <Link
              to="/how-we-work"
              className="text-sm font-semibold text-[var(--color-brand-purple)] hover:underline"
            >
              See how we work →
            </Link>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {MODELS.map(({ name, text }) => (
              <div key={name} className="bg-white rounded-2xl border border-[var(--color-border)] p-6 card-hover">
                <p className="font-[var(--font-display)] text-2xl font-extrabold gradient-text mb-2">{name}</p>
                <p className="text-sm text-[var(--color-text-secondary)] leading-snug">{text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal mt-16 pt-10 border-t border-[var(--color-border)] flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <span className="text-xs uppercase tracking-widest font-semibold text-[var(--color-text-muted)]">
            Industries we serve
          </span>
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry}
              to="/industries"
              className="font-[var(--font-display)] text-lg font-bold text-[var(--color-text-primary)] hover:text-[var(--color-brand-purple)] transition-colors"
            >
              {industry}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
