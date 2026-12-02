import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Honeypot, Input } from '@/components/ui/Field'
import { useToast } from '@/components/ui/toastContext'
import { cn } from '@/lib/cn'
import { submitForm } from '@/lib/forms'

const schema = z.object({
  email: z.email('Please enter a valid email address.'),
  website: z.string().optional(),
})

type Values = z.infer<typeof schema>

export function NewsletterForm({ className }: { className?: string }) {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: Values) => {
    try {
      await submitForm('newsletter', values)
      reset()
      toast({ title: 'You’re subscribed', description: 'Thanks — look out for our next update.' })
    } catch {
      toast({
        tone: 'error',
        title: 'Something went wrong',
        description: 'Please try again in a moment.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn('relative', className)}
      aria-labelledby="newsletter-heading"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'newsletter-email-error' : undefined}
          {...register('email')}
        />
        <Button type="submit" disabled={isSubmitting} className="shrink-0">
          {isSubmitting ? 'Subscribing…' : 'Subscribe'}
        </Button>
      </div>
      {errors.email && (
        <p id="newsletter-email-error" role="alert" className="mt-2 text-sm text-red-700">
          {errors.email.message}
        </p>
      )}
      <Honeypot {...register('website')} />
    </form>
  )
}
