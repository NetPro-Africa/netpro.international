import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Textarea({ className, ...props }: ComponentProps<'textarea'>) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        'flex min-h-28 w-full rounded-xl border border-input bg-surface px-4 py-3 text-sm text-foreground transition-colors outline-none resize-none',
        'placeholder:text-muted-foreground/70',
        'focus-visible:border-[color:var(--accent-blue)] focus-visible:ring-2 focus-visible:ring-ring/40',
        'aria-[invalid=true]:border-destructive aria-[invalid=true]:ring-destructive/30',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}

export { Textarea }
