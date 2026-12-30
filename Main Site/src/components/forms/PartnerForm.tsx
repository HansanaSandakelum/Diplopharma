import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Field, Honeypot, Input, Select, Textarea } from '@/components/ui/Field'
import { fieldAria } from '@/components/ui/fieldAria'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { useToast } from '@/components/ui/toastContext'
import { partnershipTypes } from '@/data/forms'
import { submitForm } from '@/lib/forms'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  organization: z.string().trim().min(2, 'Please enter your organization.'),
  email: z.email('Please enter a valid email address.'),
  country: z.string().trim().min(2, 'Please enter your country.'),
  partnershipType: z.enum(partnershipTypes, { error: 'Please choose a partnership type.' }),
  message: z
    .string()
    .trim()
    .min(20, 'Please tell us a little more (at least 20 characters).')
    .max(3000),
  consent: z.literal(true, { error: 'Please confirm you agree to our privacy policy.' }),
  website: z.string().optional(),
})

type Values = z.input<typeof schema>

export function PartnerForm() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<Values>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: Values) => {
    try {
      await submitForm('partner', values)
      reset()
      toast({
        title: 'Thank you — we’ve received your enquiry',
        description: 'Our business development team will reply within five working days.',
      })
    } catch {
      toast({
        tone: 'error',
        title: 'We couldn’t send your enquiry',
        description: 'Please try again, or email us directly.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative grid gap-6 sm:grid-cols-2"
      aria-label="Partner enquiry"
    >
      <Field id="p-name" label="Full name" error={errors.name?.message} required>
        <Input
          autoComplete="name"
          {...fieldAria('p-name', errors.name?.message)}
          {...register('name')}
        />
      </Field>
      <Field id="p-org" label="Organization" error={errors.organization?.message} required>
        <Input
          autoComplete="organization"
          {...fieldAria('p-org', errors.organization?.message)}
          {...register('organization')}
        />
      </Field>
      <Field id="p-email" label="Work email" error={errors.email?.message} required>
        <Input
          type="email"
          autoComplete="email"
          {...fieldAria('p-email', errors.email?.message)}
          {...register('email')}
        />
      </Field>
      <Field id="p-country" label="Country" error={errors.country?.message} required>
        <Input
          autoComplete="country-name"
          {...fieldAria('p-country', errors.country?.message)}
          {...register('country')}
        />
      </Field>
      <Field
        id="p-type"
        label="Partnership type"
        error={errors.partnershipType?.message}
        required
        className="sm:col-span-2"
      >
        <Select
          defaultValue=""
          {...fieldAria('p-type', errors.partnershipType?.message)}
          {...register('partnershipType')}
        >
          <option value="" disabled>
            Select an option
          </option>
          {partnershipTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        id="p-message"
        label="How would you like to work together?"
        error={errors.message?.message}
        hint="Please don’t include confidential information at this stage."
        required
        className="sm:col-span-2"
      >
        <Textarea
          {...fieldAria(
            'p-message',
            errors.message?.message,
            'Please don’t include confidential information at this stage.',
          )}
          {...register('message')}
        />
      </Field>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand-600)]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'p-consent-error' : undefined}
            {...register('consent')}
          />
          <span>
            <KeepEnglish text="I agree that Diplo Pharma International may use my details to respond to this enquiry, as described in the" />{' '}
            <Link to="/privacy" className="text-brand-700 underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="p-consent-error" role="alert" className="mt-2 text-sm text-red-700">
            {errors.consent.message}
          </p>
        )}
      </div>
      <Honeypot {...register('website')} />
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <Button type="submit" arrow disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send enquiry'}
        </Button>
        {isSubmitSuccessful && <p className="text-sm text-brand-700">Enquiry sent. Thank you.</p>}
      </div>
    </form>
  )
}
