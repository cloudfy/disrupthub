import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Badge } from '@/components/ui/Badge'

// The four messaging pillars.
const PILLARS = [
  {
    icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    title: 'Price at the speed of the market',
    description:
      'Launch new bundles, usage and hybrid pricing in weeks, because billing is built to change.',
  },
  {
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Capture every euro you earn',
    description:
      'Automated rating, invoicing and reconciliation close the gaps where revenue leaks.',
  },
  {
    icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
    title: 'Scale finance without scaling headcount',
    description:
      'Connect CRM, billing, ERP and payments, and let automation handle the repetitive work between them.',
  },
  {
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
    title: 'Built with you, owned by you',
    description:
      'Lead, assist or hybrid delivery, with documented artifacts by design, so your team runs it after we leave.',
  },
]

export function ValueProps() {
  const sectionRef = useScrollReveal<HTMLDivElement>()

  return (
    <section className="py-24 section-alt" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-14">
          <Badge variant="purple" className="mb-4">What you get</Badge>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[var(--color-text-primary)]">
            Billing as a growth engine
          </h2>
        </div>
        <div className="reveal-group grid sm:grid-cols-2 gap-8">
          {PILLARS.map(({ icon, title, description }) => (
            <div
              key={title}
              className="reveal bg-white rounded-2xl border border-[var(--color-border)] p-8 card-hover"
            >
              <div className="w-12 h-12 rounded-xl bg-[rgb(139_92_246/0.08)] flex items-center justify-center mb-5">
                <svg
                  className="w-6 h-6 text-[var(--color-brand-purple)]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
                </svg>
              </div>
              <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--color-text-primary)] mb-3 leading-snug">
                {title}
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed text-[0.9375rem]">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
