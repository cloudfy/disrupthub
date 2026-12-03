import { PageHeader } from '@/components/ui/PageHeader'
import { CTABanner } from '@/components/sections/CTABanner'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { usePageMeta } from '@/hooks/usePageMeta'

const SERVICES = [
  {
    id: 'assessment',
    title: 'Billing and finance assessment',
    duration: '2–4 weeks',
    description:
      'Map quote-to-cash end to end, quantify manual work and leakage, and produce a prioritized roadmap.',
    output: ['Current-state map', 'Gap analysis', 'Business case'],
  },
  {
    id: 'platforms',
    title: 'Platform selection and implementation',
    description:
      'Choose and implement the right platform for your model: Chargebee or Zuora for mature subscription businesses, Zenskar for complex contracts, Lago for open-source, usage-heavy billing.',
    output: ['Configured platform', 'Product catalog', 'Migration plan'],
  },
  {
    id: 'pricing',
    title: 'Pricing and packaging enablement',
    description: 'Make subscription, usage, hybrid and outcome-based pricing billable.',
    output: ['Rating rules', 'Metering design', 'Launch playbook'],
  },
  {
    id: 'quote-to-cash',
    title: 'Quote-to-cash and CPQ',
    description: 'Connect deal desk to billing, so what sales sells is what finance invoices.',
    output: ['CPQ flows', 'Approval rules', 'Contract-to-subscription automation'],
  },
  {
    id: 'integration',
    title: 'Integration and APIs',
    description:
      'Connect billing to CRM, ERP, payment gateways, tax engines and revenue recognition.',
    output: ['Integration architecture', 'Connectors', 'Monitoring'],
  },
  {
    id: 'automation',
    title: 'AI-assisted billing operations',
    description: 'Automate the work between systems, so finance spends its time on exceptions.',
    output: ['Reconciliation and invoice-validation automations', 'Dunning flows', 'Exception dashboards'],
  },
]

export default function Services() {
  usePageMeta({
    title: 'Services',
    path: '/services',
    description:
      'Billing assessments, platform implementation, pricing enablement, quote-to-cash and CPQ, integration and AI-assisted billing operations.',
  })
  const listRef = useScrollReveal<HTMLDivElement>()

  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Modernize the whole revenue back office"
        intro="From strategy to running operations, we modernize the whole revenue back office, one well-defined project at a time."
      />

      <section className="pb-24">
        <div ref={listRef} className="reveal-group max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          {SERVICES.map(({ id, title, duration, description, output }, index) => (
            <article
              key={id}
              id={id}
              className="reveal scroll-mt-24 bg-white rounded-2xl border border-[var(--color-border)] p-8 card-hover flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="font-[var(--font-display)] text-sm font-extrabold text-[var(--color-brand-purple)]">
                  0{index + 1}
                </span>
                {duration ? (
                  <span className="text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]">
                    {duration}
                  </span>
                ) : null}
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[var(--color-text-primary)] mb-3">
                {title}
              </h2>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">{description}</p>
              <div className="mt-auto pt-5 border-t border-[var(--color-border)]">
                <p className="text-xs uppercase tracking-widest font-semibold text-[var(--color-text-muted)] mb-3">
                  What you get
                </p>
                <ul className="space-y-2 list-none m-0 p-0">
                  {output.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                      <span aria-hidden className="mt-0.5 text-[var(--color-brand-purple)] font-bold">✓</span>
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
