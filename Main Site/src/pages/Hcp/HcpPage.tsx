import { Stethoscope } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { PageHero } from '@/components/layout/PageHero'
import { Section } from '@/components/layout/Section'
import { Seo } from '@/components/layout/Seo'
import { Button } from '@/components/ui/Button'
import { Dialog } from '@/components/ui/Dialog'

const KEY = 'dp-hcp-confirmed'

const readConfirmed = () => {
  try {
    return sessionStorage.getItem(KEY) === 'yes'
  } catch {
    return false
  }
}

/**
 * Healthcare-professional area — stub. Content behind the self-declaration
 * gate must be approved by medical/regulatory before launch.
 */
export default function HcpPage() {
  const navigate = useNavigate()
  const [confirmed, setConfirmed] = useState(readConfirmed)

  const confirm = () => {
    try {
      sessionStorage.setItem(KEY, 'yes')
    } catch {
      /* ignore */
    }
    setConfirmed(true)
  }

  return (
    <>
      <Seo
        title="Healthcare Professionals"
        path="/hcp"
        noindex
        description="Information for healthcare professionals."
      />
      <Dialog
        open={!confirmed}
        onOpenChange={(open) => !open && !confirmed && navigate('/')}
        title="For healthcare professionals"
        description="The information in this section is intended for healthcare professionals only."
      >
        <div className="flex items-start gap-4 rounded-xl bg-brand-50 p-4 text-sm text-ink-soft">
          <Stethoscope
            aria-hidden="true"
            strokeWidth={1.5}
            className="mt-0.5 size-5 shrink-0 text-brand-600"
          />
          <p>
            Please confirm that you are a healthcare professional to continue. If you are a patient
            or member of the public, please return to the main site.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate('/')}>
            I am not a healthcare professional
          </Button>
          <Button onClick={confirm}>I confirm I am a healthcare professional</Button>
        </div>
      </Dialog>

      {confirmed && (
        <>
          <PageHero
            eyebrow="Healthcare Professionals"
            title={'Resources for\nhealthcare professionals.'}
            body="Scientific and medical resources for clinicians and pharmacists. This area is under construction."
            art="capsule"
          />
          <Section variant="surface">
            <div className="rounded-[var(--radius-card)] border border-dashed border-brand-300 bg-brand-50 p-10 text-center">
              <h2 className="text-h3">Coming soon</h2>
              <p className="mx-auto mt-3 max-w-xl text-ink-soft">
                {/* TODO: medical information request form, product information and congress materials — approved content only. */}
                Medical information, product resources and scientific materials will be published
                here once approved.
              </p>
              <Button to="/contact" variant="secondary" className="mt-6">
                Request medical information
              </Button>
            </div>
          </Section>
        </>
      )}
      {!confirmed && (
        <div className="min-h-[60vh] bg-canvas">
          <h1 className="sr-only">Healthcare professionals</h1>
        </div>
      )}
    </>
  )
}
