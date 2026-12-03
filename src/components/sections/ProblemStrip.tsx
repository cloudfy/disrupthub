import { useScrollReveal } from '@/hooks/useScrollReveal'

const PROBLEMS = [
  'Pricing changes take months because billing cannot keep up.',
  'Spreadsheets and manual invoicing sit between CRM, billing and ERP.',
  'Revenue leaks through missed usage, unbilled add-ons and failed payments.',
  'Month-end close is slow and audits are painful.',
  'A billing platform was bought but never fully adopted.',
]

export function ProblemStrip() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="py-20 section-alt">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal">
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[var(--color-text-primary)] mb-5 leading-tight">
            Your pricing evolved. Your billing didn't.
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
            New bundles, usage-based plans and AI add-ons are being priced in spreadsheets, invoiced
            by hand and reconciled at month-end. Every manual step slows growth and leaks revenue.
          </p>
        </div>
        <ul className="reveal-group space-y-3 list-none m-0 p-0">
          {PROBLEMS.map((problem) => (
            <li
              key={problem}
              className="reveal flex items-start gap-3 bg-white rounded-xl border border-[var(--color-border)] px-5 py-4 text-[0.9375rem] text-[var(--color-text-secondary)]"
            >
              <span aria-hidden className="mt-0.5 font-bold text-[var(--color-brand-purple)]">!</span>
              {problem}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
