'use client'

import { useActionState } from 'react'
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react'
import { sendMessage, type ContactState } from '@/app/contact/actions'
import { cn } from '@/lib/utils'

const initial: ContactState = { status: 'idle' }

const fieldClass =
  'w-full border-0 border-b border-border bg-transparent px-0 py-4 text-lg outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-lime'

export function ContactForm() {
  const [state, action, pending] = useActionState(sendMessage, initial)

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-6 rounded-3xl border border-lime/30 bg-lime/5 p-10">
        <CheckCircle2 className="size-10 text-signal" aria-hidden="true" />
        <p className="font-display text-2xl tracking-tight md:text-3xl">{state.message}</p>
      </div>
    )
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-10">
      <div className="grid gap-10 md:grid-cols-2">
        <Field id="name" label="Your name" error={state.errors?.name}>
          <input id="name" name="name" autoComplete="name" required placeholder="Jane Doe" className={fieldClass} aria-invalid={!!state.errors?.name} aria-describedby={state.errors?.name ? 'name-error' : undefined} />
        </Field>
        <Field id="email" label="Email address" error={state.errors?.email}>
          <input id="email" name="email" type="email" autoComplete="email" required placeholder="jane@company.com" className={fieldClass} aria-invalid={!!state.errors?.email} aria-describedby={state.errors?.email ? 'email-error' : undefined} />
        </Field>
      </div>
      <Field id="message" label="Project details" error={state.errors?.message}>
        <textarea id="message" name="message" rows={5} required placeholder="What are you building, and how can I help?" className={cn(fieldClass, 'resize-none')} aria-invalid={!!state.errors?.message} aria-describedby={state.errors?.message ? 'message-error' : undefined} />
      </Field>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-lime px-8 font-medium text-ink transition-transform hover:scale-[1.02] disabled:opacity-70"
        >
          {pending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
          {pending ? 'Sending' : 'Send message'}
          {!pending && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
        </button>
        {state.status === 'error' && (
          <p role="alert" className="text-sm text-destructive">
            {state.message}
          </p>
        )}
      </div>
    </form>
  )
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm text-muted-foreground">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
