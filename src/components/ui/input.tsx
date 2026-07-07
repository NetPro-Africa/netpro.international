import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

function Input({ className, type, ...props }: ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full rounded-xl border border-input bg-surface px-4 py-2 text-sm text-foreground transition-colors outline-none',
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

export { Input }
