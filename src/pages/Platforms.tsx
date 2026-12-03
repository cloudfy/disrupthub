import { PageHeader } from '@/components/ui/PageHeader'
import { CTABanner } from '@/components/sections/CTABanner'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { usePageMeta } from '@/hooks/usePageMeta'

// Only list partnership status or certifications Disrupt Hub actually holds.
const PLATFORMS = [
  {
    name: 'Chargebee',
    description: 'Subscription billing and revenue operations for fast-growing SaaS and media.',
  },
  {
    name: 'Zuora',
    description: 'Enterprise subscription, usage and revenue management.',
  },
  {
    name: 'Zenskar',
    description: 'Contract-driven billing and revenue recognition for complex B2B deals.',
  },
  {
    name: 'Lago',
    description: 'Open-source, API-first metering and usage-based billing.',
  },
  {
    name: 'APIs and integration',
    description: 'CRM, ERP, payments, tax and data warehouse.',
  },
]

export default function Platforms() {
  usePageMeta({
    title: 'Platforms',
    path: '/platforms',
    description:
      'Platform-fluent, not platform-captive: we implement Chargebee, Zuora, Zenskar and Lago, and integrate them with your CRM, ERP, payments and tax.',
  })
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <>
      <PageHeader
        eyebrow="Platforms"
        title="Platform-fluent, not platform-captive"
        intro="We recommend what fits your pricing model and your team, then implement, migrate and tune it."
      />

      <section className="pb-24">
        <div ref={ref} className="reveal-group max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PLATFORMS.map(({ name, description }) => (
            <article
              key={name}
              className="reveal bg-white rounded-2xl border border-[var(--color-border)] p-8 card-hover"
            >
              <h2 className="font-[var(--font-display)] text-2xl font-extrabold gradient-text mb-3 inline-block">
                {name}
              </h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  )
}
