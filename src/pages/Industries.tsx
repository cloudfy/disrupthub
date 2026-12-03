import { PageHeader } from '@/components/ui/PageHeader'
import { CTABanner } from '@/components/sections/CTABanner'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { usePageMeta } from '@/hooks/usePageMeta'

const INDUSTRIES = [
  {
    name: 'Media and publishing',
    description:
      'Subscriptions, bundles, paywalls, advertising and licensing revenue on one billing backbone. Handle promotions, trials and churn-saving offers without manual work.',
    focus: ['Subscriptions and bundles', 'Promotions and trials', 'Pause and win-back offers', 'Advertising and licensing revenue'],
    accent: '#8B5CF6',
  },
  {
    name: 'Software and IT',
    description:
      'Seat, usage and hybrid pricing, including AI credits and consumption plans. Get multi-entity invoicing, revenue recognition and clean SaaS metrics.',
    focus: ['Seat, usage and hybrid pricing', 'Credits and consumption plans', 'Multi-entity invoicing', 'Revenue recognition and SaaS metrics'],
    accent: '#3B82F6',
  },
  {
    name: 'Fintech',
    description:
      'Transaction- and volume-based fees, partner revenue shares and audit-ready controls. Billing designed for regulators, auditors and high volumes.',
    focus: ['Transaction and volume fees', 'Partner revenue shares', 'Audit-ready controls', 'High-volume invoicing'],
    accent: '#6366F1',
  },
]

export default function Industries() {
  usePageMeta({
    title: 'Industries',
    path: '/industries',
    description:
      'Billing and finance modernization for media and publishing, software and IT, and fintech companies.',
  })
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Built for how your industry charges"
        intro="Media, software and fintech companies change how they charge faster than most billing stacks can follow. We close that gap."
      />

      <section className="pb-24">
        <div ref={ref} className="reveal-group max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
          {INDUSTRIES.map(({ name, description, focus, accent }) => (
            <article
              key={name}
              className="reveal bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden card-hover flex flex-col"
            >
              <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${accent}, #3B82F6)` }} />
              <div className="p-8 flex flex-col flex-1">
                <h2 className="font-[var(--font-display)] text-2xl font-extrabold mb-3" style={{ color: accent }}>
                  {name}
                </h2>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">{description}</p>
                <ul className="mt-auto space-y-2 list-none m-0 p-0">
                  {focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                      <span aria-hidden className="mt-0.5 font-bold" style={{ color: accent }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
