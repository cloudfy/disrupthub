import { Link } from 'react-router-dom'
import { Badge, Button, Card } from '@/components/ui'
import { PageHeader } from '@/components/ui/PageHeader'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { usePageMeta } from '@/hooks/usePageMeta'

const ENGAGEMENT_MODELS = [
  {
    title: 'Lead',
    accent: 'purple',
    whoLeads: 'Disrupt Hub runs the project end to end.',
    bestWhen: 'You need a result and lack in-house billing expertise.',
    detail:
      'We manage delivery against the RACI, budget, milestones and agreed targets. You provide domain knowledge and subject matter experts; we can add implementation resources and operate on your behalf.',
  },
  {
    title: 'Assist',
    accent: 'blue',
    whoLeads: 'Your team leads; we provide specialists.',
    bestWhen: 'You have a project owner and need platform or integration depth.',
    detail:
      'You run the project and program, with our specialists contributing at the points that matter: platform design, integration architecture, migration and testing.',
  },
  {
    title: 'Hybrid',
    accent: 'mixed',
    whoLeads: 'Shared ownership, defined per workstream.',
    bestWhen: 'You want to build internal capability while delivering fast.',
    detail:
      'We agree the split of leadership, advice and execution per workstream, and the mix of your resources and ours, around the engagement.',
  },
]

const ARTIFACTS = [
  'Process maps',
  'Solution designs',
  'Configuration specs',
  'Integration contracts',
  'Test packs',
  'Runbooks',
]

const PHASES = [
  {
    name: 'Assess',
    description: 'Map quote-to-cash end to end, quantify manual work and leakage, and agree the business case.',
    deliverable: 'Current-state map and prioritized roadmap',
  },
  {
    name: 'Design',
    description: 'Design the target process, product catalog, pricing rules and integration architecture.',
    deliverable: 'Solution design and configuration specs',
  },
  {
    name: 'Build',
    description: 'Configure the platform, build connectors and automations, and test against real scenarios.',
    deliverable: 'Configured platform, integrations and test packs',
  },
  {
    name: 'Migrate',
    description: 'Move customers, subscriptions and balances with reconciled cut-over and parallel runs.',
    deliverable: 'Migrated data and signed-off reconciliation',
  },
  {
    name: 'Operate',
    description: 'Hand over to your team, automate the recurring work and tune what you learn after go-live.',
    deliverable: 'Runbooks, monitoring and automated checks',
  },
]

const RESOURCES = [
  {
    title: 'Billing experts',
    description:
      'Expertise across quote-to-cash, pricing and packaging, and billing platforms. We help you turn billing into a driver of value across the customer lifecycle.',
    accent: 'purple',
  },
  {
    title: 'Solution architects',
    description:
      'Deep experience in billing and financial systems integration, including ETL, process flows and middleware that connect billing to CRM, ERP, payments and tax.',
    accent: 'blue',
  },
  {
    title: 'Project and program managers',
    description:
      'Delivery leadership across agile and fixed-scope engagements, with clear RACI ownership, budget and cost control, milestones and governance.',
    accent: 'blue',
  },
  {
    title: 'Integration and automation engineers',
    description:
      'API and connector engineering, plus AI-assisted automation of reconciliation, invoice validation, dunning and exception handling.',
    accent: 'purple',
  },
]

function accentColor(accent: string) {
  return accent === 'blue' ? 'var(--color-brand-blue)' : 'var(--color-brand-purple)'
}

export default function HowWeWork() {
  usePageMeta({
    title: 'How We Work',
    path: '/how-we-work',
    description:
      'Lead, assist or hybrid delivery for billing and finance projects, with documented artifacts your team owns. Assess, design, build, migrate, operate.',
  })
  const modelsRef = useScrollReveal<HTMLDivElement>()
  const artifactsRef = useScrollReveal<HTMLDivElement>()
  const methodRef = useScrollReveal<HTMLDivElement>()
  const resourcesRef = useScrollReveal<HTMLDivElement>()

  return (
    <>
      <PageHeader
        eyebrow="How we work"
        title="Three ways to work with us. One standard of delivery."
        intro="Choose how much we own. Every engagement runs in short, outcome-based phases and leaves your team with documented artifacts."
      />

      {/* Engagement models */}
      <section className="pb-24">
        <div ref={modelsRef} className="reveal-group max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_MODELS.map((model, index) => (
              <div key={model.title} className="reveal h-full">
                <Card padding="lg" hover className="h-full flex flex-col relative overflow-hidden">
                  {model.accent === 'mixed' ? (
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ background: 'linear-gradient(90deg, var(--color-brand-purple), var(--color-brand-blue))' }}
                    />
                  ) : null}
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <span
                      className="font-[var(--font-display)] text-sm font-extrabold"
                      style={{ color: accentColor(model.accent) }}
                    >
                      0{index + 1}
                    </span>
                    <Badge variant={model.accent === 'blue' ? 'blue' : 'purple'}>
                      {model.accent === 'mixed' ? 'Flexible' : 'Engagement model'}
                    </Badge>
                  </div>
                  <h2 className="font-[var(--font-display)] text-3xl font-extrabold text-[var(--color-text-primary)] mb-3">
                    {model.title}
                  </h2>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">{model.detail}</p>
                  <dl className="border-t border-[var(--color-border)] mt-auto m-0">
                    {[
                      { label: 'Who leads', text: model.whoLeads },
                      { label: 'Best when', text: model.bestWhen },
                    ].map(({ label, text }) => (
                      <div
                        key={label}
                        className="grid grid-cols-[6.5rem_1fr] gap-4 py-4 border-b border-[var(--color-border)] last:border-b-0"
                      >
                        <dt className="text-xs font-bold uppercase tracking-wide text-[var(--color-text-muted)] leading-relaxed">
                          {label}
                        </dt>
                        <dd className="text-sm text-[var(--color-text-secondary)] leading-relaxed m-0">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artifacts by design */}
      <section className="py-24 section-alt">
        <div ref={artifactsRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <Badge variant="purple" className="mb-4">Artifacts by design</Badge>
            <h2 className="font-[var(--font-display)] text-4xl font-extrabold text-[var(--color-text-primary)] mb-5 leading-tight">
              You own everything we build.
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
              Every engagement produces documented, reusable artifacts. Your team can run, extend and
              audit the solution after we leave.
            </p>
          </div>
          <ul className="reveal-group grid grid-cols-2 gap-4 list-none m-0 p-0">
            {ARTIFACTS.map((artifact) => (
              <li
                key={artifact}
                className="reveal bg-white rounded-xl border border-[var(--color-border)] px-5 py-4 font-semibold text-[var(--color-text-primary)]"
              >
                {artifact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Method */}
      <section className="py-24">
        <div ref={methodRef} className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-14">
            <Badge variant="gray" className="mb-4">Our method</Badge>
            <h2 className="font-[var(--font-display)] text-4xl font-extrabold text-[var(--color-text-primary)] mb-4">
              Assess → Design → Build → Migrate → Operate
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
              Short, outcome-based phases, each ending in a working deliverable, not a slide deck.
            </p>
          </div>
          <ol className="reveal-group grid md:grid-cols-5 gap-4 list-none m-0 p-0">
            {PHASES.map(({ name, description, deliverable }, index) => (
              <li
                key={name}
                className="reveal bg-white rounded-2xl border border-[var(--color-border)] p-6 card-hover flex flex-col"
              >
                <span className="font-[var(--font-display)] text-sm font-extrabold text-[var(--color-brand-purple)] mb-2">
                  0{index + 1}
                </span>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--color-text-primary)] mb-2">
                  {name}
                </h3>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-4">{description}</p>
                <p className="mt-auto text-xs font-semibold text-[var(--color-text-primary)] pt-4 border-t border-[var(--color-border)]">
                  {deliverable}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Specialist resources */}
      <section className="py-24 section-alt">
        <div ref={resourcesRef} className="reveal-group max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="reveal text-center mb-14">
            <Badge variant="gray" className="mb-4">Who you work with</Badge>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[var(--color-text-primary)] mb-4">
              Specialist expertise, shaped to the engagement
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto leading-relaxed">
              Bring in focused billing and finance expertise alongside your team, matched to the model
              and outcomes of your project.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {RESOURCES.map((resource, index) => (
              <div key={resource.title} className="reveal h-full">
                <Card padding="lg" hover className="h-full relative overflow-hidden">
                  <div
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-1"
                    style={{ background: accentColor(resource.accent) }}
                  />
                  <div className="flex items-start gap-5">
                    <span
                      className="flex-none w-10 h-10 rounded-lg flex items-center justify-center text-sm font-extrabold border"
                      style={{
                        color: accentColor(resource.accent),
                        background: resource.accent === 'blue' ? 'rgb(59 130 246 / 0.08)' : 'rgb(139 92 246 / 0.08)',
                        borderColor: resource.accent === 'blue' ? 'rgb(59 130 246 / 0.18)' : 'rgb(139 92 246 / 0.18)',
                      }}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="font-[var(--font-display)] text-xl font-bold text-[var(--color-text-primary)] mb-3">
                        {resource.title}
                      </h3>
                      <p className="text-[0.9375rem] text-[var(--color-text-secondary)] leading-relaxed">
                        {resource.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="font-[var(--font-display)] text-3xl font-extrabold text-[var(--color-text-primary)] mb-4">
            Start with an assessment
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-8">
            In two to four weeks you get a current-state map, a gap analysis and a business case you can
            act on, whoever does the work.
          </p>
          <Link to="/contact" tabIndex={-1}>
            <Button variant="primary" size="lg">Book a billing assessment →</Button>
          </Link>
        </div>
      </section>
    </>
  )
}
