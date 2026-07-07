import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircleIcon, PaperPlaneTiltIcon, SpinnerIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { site } from '@/content/site'

const schema = z.object({
  name: z.string().min(2, 'Please enter your name.'),
  email: z.string().min(1, 'Please enter your email.').email('That email does not look right.'),
  company: z.string().optional(),
  message: z.string().min(10, 'A sentence or two about the project helps.'),
})

type FormValues = z.infer<typeof schema>

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error ? (
        <p className="text-xs text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function ContactForm() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: FormValues) => {
    // No backend is wired here. We hand the message to the visitor's mail
    // client via mailto so nothing is sent on their behalf without consent.
    const body = [
      `Name: ${values.name}`,
      values.company ? `Company: ${values.company}` : null,
      `Email: ${values.email}`,
      '',
      values.message,
    ]
      .filter(Boolean)
      .join('\n')

    await new Promise((r) => setTimeout(r, 400))
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `New enquiry from ${values.name}`,
    )}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl border border-border bg-surface p-8">
        <span className="grid size-12 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent-cyan)_18%,transparent)] text-accent-cyan">
          <CheckCircleIcon className="size-6" weight="duotone" />
        </span>
        <h3 className="font-display text-xl tracking-tight text-foreground">
          Your message is ready to send
        </h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          We opened your mail app with the details filled in. Send it our way and we will get back
          to you within two working days. Prefer email directly? Reach us at {site.email}.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSent(false)}>
          Write another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" htmlFor="name" error={errors.name?.message}>
          <Input
            id="name"
            placeholder="Ada Okafor"
            aria-invalid={!!errors.name}
            {...register('name')}
          />
        </Field>
        <Field label="Work email" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            {...register('email')}
          />
        </Field>
      </div>

      <Field label="Company (optional)" htmlFor="company" error={errors.company?.message}>
        <Input id="company" placeholder="Where you work" {...register('company')} />
      </Field>

      <Field label="What are you trying to build?" htmlFor="message" error={errors.message?.message}>
        <Textarea
          id="message"
          rows={5}
          placeholder="A few lines about the problem, the timeline, and what success looks like."
          aria-invalid={!!errors.message}
          {...register('message')}
        />
      </Field>

      <div className="mt-1">
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <SpinnerIcon className="size-4 animate-spin" />
              Preparing
            </>
          ) : (
            <>
              Send message
              <PaperPlaneTiltIcon weight="bold" />
            </>
          )}
        </Button>
      </div>
    </form>
  )
}
