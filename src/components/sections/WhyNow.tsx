import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Badge } from '@/components/ui/Badge'
import { SOURCES } from '@/lib/site'

const STATS = [
  {
    value: '97%',
    label: 'of SaaS finance leaders say their order-to-cash technology cannot handle new, complex pricing.',
    source: SOURCES.zuoraUbp,
  },
  {
    value: '3–5%',
    label: 'of every company’s revenue is lost to revenue leakage, at a minimum.',
    source: SOURCES.mgiLeakage,
  },
  {
    value: '50%',
    label: 'of CFOs name digital transformation of finance as their top priority for 2026.',
    source: SOURCES.deloitteCfo,
  },
]

export function WhyNow() {
  const ref = useScrollReveal<HTMLElement>()

  return (
    <section ref={ref} className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-14">
          <Badge variant="gray" className="mb-4">Why now</Badge>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[var(--color-text-primary)] mb-4">
            Flexible pricing wins. Most billing can't keep up.
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            The advantage goes to companies that make billing as flexible as their pricing. Platforms
            alone don't deliver it; well-designed processes, clean integrations and owned artifacts do.
          </p>
        </div>

        <div className="reveal-group grid md:grid-cols-3 gap-8">
          {STATS.map(({ value, label, source }) => (
            <figure
              key={value}
              className="reveal bg-white rounded-2xl border border-[var(--color-border)] p-8 card-hover m-0 flex flex-col"
            >
              <p className="font-[var(--font-display)] text-5xl font-extrabold gradient-text mb-3">{value}</p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed text-[0.9375rem] mb-6">{label}</p>
              <figcaption className="mt-auto text-xs text-[var(--color-text-muted)]">
                Source:{' '}
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[var(--color-brand-purple)]"
                >
                  {source.label}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
