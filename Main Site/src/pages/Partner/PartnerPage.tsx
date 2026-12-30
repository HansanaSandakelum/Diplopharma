import { PartnerForm } from '@/components/forms/PartnerForm'
import { partnershipTypes } from '@/data/forms'
import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Reveal } from '@/components/motion/Reveal'
import { Stagger, StaggerItem } from '@/components/motion/Stagger'
import { IconChip } from '@/components/ui/IconChip'
import type { IconName } from '@/lib/icons'

const partnershipIcons: Record<(typeof partnershipTypes)[number], IconName> = {
  Licensing: 'badge',
  'Co-development': 'repeat',
  Distribution: 'globe',
  'Research collaboration': 'microscope',
  Other: 'sparkles',
}

export default function PartnerPage() {
  return (
    <>
      <Seo
        title="Partner With Us"
        description="Talk to Diplo Pharma International about licensing, co-development, distribution and research collaboration."
        path="/partner"
      />
      <PageHero
        eyebrow="Partner With Us"
        title={'Great science travels\nfurther together.'}
        body="We partner with biotech companies, universities and distributors who share our commitment to rigorous science and patient impact."
        art="molecule"
      />

      <Section variant="surface">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-h3">Ways to work with us</h2>
            <Stagger as="ul" className="mt-8 space-y-3">
              {partnershipTypes.map((type) => (
                <StaggerItem
                  as="li"
                  key={type}
                  className="flex items-center gap-4 rounded-2xl border border-line bg-canvas p-4"
                >
                  <IconChip icon={partnershipIcons[type]} />
                  <span className="font-medium text-ink">{type}</span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
          <Reveal className="lg:col-span-8">
            <div className="rounded-[var(--radius-card)] border border-line bg-white p-6 shadow-card md:p-10">
              <h2 className="text-h3">Start a conversation</h2>
              <p className="mt-2 mb-8 text-ink-soft">Fields marked * are required.</p>
              <PartnerForm />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
