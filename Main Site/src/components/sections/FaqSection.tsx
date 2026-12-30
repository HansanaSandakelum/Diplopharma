import { Section, SectionHeader } from '@/components/layout/Section'
import { Reveal } from '@/components/motion/Reveal'
import { AccordionItem, AccordionRoot } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { faqHeading } from '@/data/home'
import { faqs } from '@/data/faqs'

export function FaqSection() {
  return (
    <Section variant="canvas">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow={faqHeading.eyebrow}
              title={faqHeading.title}
              body={faqHeading.body}
            />
            <Reveal className="mt-8">
              <Button to={faqHeading.cta.to} variant="secondary" arrow>
                {faqHeading.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>
        <Reveal className="lg:col-span-7">
          <AccordionRoot
            type="single"
            collapsible
            defaultValue="faq-0"
            className="border-t border-line"
          >
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i}`}
                title={<KeepEnglish text={faq.question} />}
              >
                <KeepEnglish text={faq.answer} />
              </AccordionItem>
            ))}
          </AccordionRoot>
        </Reveal>
      </div>
    </Section>
  )
}
