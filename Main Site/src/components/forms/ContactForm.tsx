import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Field, Honeypot, Input, Select, Textarea } from '@/components/ui/Field'
import { fieldAria } from '@/components/ui/fieldAria'
import { KeepEnglish } from '@/components/ui/KeepEnglish'
import { useToast } from '@/components/ui/toastContext'
import { contactTopics as topics } from '@/data/forms'
import { submitForm } from '@/lib/forms'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.email('Please enter a valid email address.'),
  topic: z.enum(topics, { error: 'Please choose a topic.' }),
  message: z.string().trim().min(10, 'Please enter a message (at least 10 characters).').max(3000),
  consent: z.literal(true, { error: 'Please confirm you agree to our privacy policy.' }),
  website: z.string().optional(),
})

type Values = z.input<typeof schema>

export function ContactForm() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: Values) => {
    try {
      await submitForm('contact', values)
      reset()
      toast({
        title: 'Message sent',
        description: 'Thanks for getting in touch. We’ll reply as soon as we can.',
      })
    } catch {
      toast({
        tone: 'error',
        title: 'We couldn’t send your message',
        description: 'Please try again in a moment.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative grid gap-6 sm:grid-cols-2"
      aria-label="Contact form"
    >
      <Field id="c-name" label="Name" error={errors.name?.message} required>
        <Input
          autoComplete="name"
          {...fieldAria('c-name', errors.name?.message)}
          {...register('name')}
        />
      </Field>
      <Field id="c-email" label="Email" error={errors.email?.message} required>
        <Input
          type="email"
          autoComplete="email"
          {...fieldAria('c-email', errors.email?.message)}
          {...register('email')}
        />
      </Field>
      <Field
        id="c-topic"
        label="Topic"
        error={errors.topic?.message}
        required
        className="sm:col-span-2"
      >
        <Select
          defaultValue=""
          {...fieldAria('c-topic', errors.topic?.message)}
          {...register('topic')}
        >
          <option value="" disabled>
            Select a topic
          </option>
          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </Select>
      </Field>
      <Field
        id="c-message"
        label="Message"
        error={errors.message?.message}
        required
        className="sm:col-span-2"
      >
        <Textarea {...fieldAria('c-message', errors.message?.message)} {...register('message')} />
      </Field>
      <div className="sm:col-span-2">
        <p className="mb-4 rounded-xl bg-brand-50 p-4 text-sm text-ink-soft">
          To report a side effect, please use the safety contacts on this page rather than this
          form, so your report reaches our pharmacovigilance team straight away.
        </p>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-ink-soft">
          <input
            type="checkbox"
            className="mt-0.5 size-5 shrink-0 accent-[var(--color-brand-600)]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? 'c-consent-error' : undefined}
            {...register('consent')}
          />
          <span>
            <KeepEnglish text="I agree that Diplo Pharma International may use my details to respond, as described in the" />{' '}
            <Link to="/privacy" className="text-brand-700 underline underline-offset-4">
              privacy policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="c-consent-error" role="alert" className="mt-2 text-sm text-red-700">
            {errors.consent.message}
          </p>
        )}
      </div>
      <Honeypot {...register('website')} />
      <div className="sm:col-span-2">
        <Button type="submit" arrow disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
      </div>
    </form>
  )
}
