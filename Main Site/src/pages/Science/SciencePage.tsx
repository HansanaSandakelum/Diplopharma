import { Seo } from '@/components/layout/Seo'
import { BodyMap } from '@/components/sections/BodyMap'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { DarkStatement } from '@/components/sections/DarkStatement'
import { GlobeImpact } from '@/components/sections/GlobeImpact'
import { PeopleScience } from '@/components/sections/PeopleScience'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { ResearchPlatform } from '@/components/sections/ResearchPlatform'
import { ScienceHero } from '@/components/sections/ScienceHero'
import { ScienceIntro } from '@/components/sections/ScienceIntro'
import { StoriesCarousel } from '@/components/sections/StoriesCarousel'
import { scienceStatement } from '@/data/science'

export default function SciencePage() {
  return (
    <>
      <Seo
        title="Science & Research"
        description="How Diplo Pharma International turns an understanding of disease biology into new medicines: our research platform, therapeutic focus and the path from question to medicine."
        path="/science"
      />
      <ScienceHero />
      <ScienceIntro />
      <BodyMap />
      <ProcessSteps />
      <GlobeImpact />
      <PeopleScience />
      <DarkStatement lines={scienceStatement} variant="ring" as="p" />
      <ResearchPlatform />
      <StoriesCarousel variant="surface" />
      <CtaPanel primary={{ label: 'Our pipeline', to: '/pipeline' }} />
    </>
  )
}
