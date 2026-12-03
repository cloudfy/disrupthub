import { Hero } from '@/components/sections/Hero'
import { ProblemStrip } from '@/components/sections/ProblemStrip'
import { WhatWeDo } from '@/components/sections/WhatWeDo'
import { WhyNow } from '@/components/sections/WhyNow'
import { ValueProps } from '@/components/sections/ValueProps'
import { HowWeWorkTeaser } from '@/components/sections/HowWeWorkTeaser'
import { CaseStories } from '@/components/sections/CaseStories'
import { CTABanner } from '@/components/sections/CTABanner'
import { usePageMeta } from '@/hooks/usePageMeta'

export default function Home() {
  usePageMeta({ path: '/' })

  return (
    <>
      <Hero />
      <ProblemStrip />
      <WhatWeDo />
      <WhyNow />
      <ValueProps />
      <HowWeWorkTeaser />
      <CaseStories />
      <CTABanner />
    </>
  )
}
