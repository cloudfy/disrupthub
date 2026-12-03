// Site-wide constants: canonical URL, contact details and cited research.

export const SITE_URL = 'https://www.disrupthub.cloud'
export const SITE_NAME = 'Disrupt Hub'

// TODO(confirm): make sure this mailbox exists before going live.
export const CONTACT_EMAIL = 'hello@disrupthub.cloud'

export const DEFAULT_TITLE = 'Disrupt Hub — Billing & Finance Modernization'
export const DEFAULT_DESCRIPTION =
  'We design and build automated quote-to-cash on Chargebee, Zuora, Zenskar and Lago for media, software and fintech companies. With you, not for you.'

/** Research cited on the site. Vendor research is named as such. */
export const SOURCES = {
  zuoraUbp: {
    label: 'Zuora, Aug 2025',
    href: 'https://www.zuora.com/guides/usage-based-pricing-is-breaking-your-back-office-heres-how-to-fix-it',
  },
  mgiLeakage: {
    label: 'MGI Research, Dec 2025',
    href: 'https://mgiresearch.com/research/revenue-leakage-series-part-4-the-real-impact-of-revenue-leakage/',
  },
  deloitteCfo: {
    label: 'Deloitte CFO Signals, Q4 2025',
    href: 'https://www.deloitte.com/us/en/about/press-room/deloitte-q4-2025-cfo-signals-survey.htm',
  },
} as const
