import { Seo } from '@/components/layout/Seo'
import { CtaPanel } from '@/components/sections/CtaPanel'
import { DarkStatement } from '@/components/sections/DarkStatement'
import { FaqSection } from '@/components/sections/FaqSection'
import { FocusGrid } from '@/components/sections/FocusGrid'
import { HomeHero } from '@/components/sections/HomeHero'
import { InsightsGrid } from '@/components/sections/InsightsGrid'
import { PipelineTeaser } from '@/components/sections/PipelineTeaser'
import { RdIntro } from '@/components/sections/RdIntro'
import { ResponsibilitySplit } from '@/components/sections/ResponsibilitySplit'
import { StatsBand } from '@/components/sections/StatsBand'
import { StoriesCarousel } from '@/components/sections/StoriesCarousel'
import { ValuesWave } from '@/components/sections/ValuesWave'
import { WhoWeAre } from '@/components/sections/WhoWeAre'
import { beyondMedicine } from '@/data/home'

export default function HomePage() {
  return (
    <>
      <Seo path="/" />
      <HomeHero />
      <WhoWeAre />
      <ValuesWave />
      <StatsBand />
      <DarkStatement lines={beyondMedicine} as="p" />
      <RdIntro />
      <FocusGrid />
      <PipelineTeaser />
      <StoriesCarousel />
      <ResponsibilitySplit />
      <InsightsGrid />
      <FaqSection />
      <CtaPanel />
    </>
  )
}
