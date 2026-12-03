import { Link } from 'react-router-dom'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { Badge } from '@/components/ui/Badge'

const OFFERINGS = [
  {
    badge: 'Quote-to-cash',
    title: 'Quote-to-cash and CPQ',
    description: 'Quotes that become contracts, subscriptions and invoices with no rekeying.',
    gradient: 'from-[#8B5CF6] to-[#6D28D9]',
    iconPath:
      'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
  },
  {
    badge: 'Platforms',
    title: 'Billing platforms',
    description: 'Chargebee, Zuora, Zenskar and Lago, implemented, migrated and tuned.',
    gradient: 'from-[#3B82F6] to-[#2563EB]',
    iconPath:
      'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z',
  },
  {
    badge: 'Integration',
    title: 'Back-office integration',
    description: 'APIs to your CRM, ERP, payments, tax and revenue recognition.',
    gradient: 'from-[#6366F1] to-[#4F46E5]',
    iconPath:
      'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4',
  },
  {
    badge: 'Automation',
    title: 'AI-assisted billing operations',
    description: 'Automated reconciliation, invoice checks, collections and anomaly alerts.',
    gradient: 'from-[#8B5CF6] to-[#3B82F6]',
    iconPath:
      'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  },
]

export function WhatWeDo() {
  const sectionRef = useScrollReveal<HTMLDivElement>()

  return (
    <section id="what-we-do" className="py-24" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <Badge variant="gray" className="mb-4">What We Do</Badge>
          <h2 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold text-[var(--color-text-primary)] mb-4">
            Lean, automated quote-to-cash
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            From the first quote to cash in the bank, we modernize the revenue back office one
            well-defined project at a time.
          </p>
        </div>

        <div className="reveal-group grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {OFFERINGS.map(({ badge, title, description, gradient, iconPath }) => (
            <div
              key={title}
              className="reveal bg-white rounded-2xl border border-[var(--color-border)] overflow-hidden card-hover flex flex-col"
            >
              <div className={`bg-gradient-to-br ${gradient} p-6 flex items-center justify-center`}>
                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
                  <svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    aria-hidden
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d={iconPath} />
                  </svg>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <Badge variant="purple" className="mb-4 self-start">{badge}</Badge>
                <h3 className="font-[var(--font-display)] text-lg font-bold text-[var(--color-text-primary)] mb-2 leading-snug">
                  {title}
                </h3>
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">{description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <Link
            to="/services"
            className="text-sm font-semibold text-[var(--color-brand-purple)] hover:underline"
          >
            Explore all services →
          </Link>
        </div>
      </div>
    </section>
  )
}
