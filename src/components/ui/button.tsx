import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:translate-y-px [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'text-primary-foreground shadow-[0_8px_30px_-8px_rgba(91,140,255,0.6)] bg-[linear-gradient(100deg,var(--accent-blue),var(--accent-violet)_55%,var(--accent-cyan))] bg-[length:180%_auto] bg-[position:0%] hover:bg-[position:100%] hover:shadow-[0_12px_44px_-8px_rgba(166,107,255,0.65)] hover:-translate-y-0.5',
        secondary:
          'bg-secondary text-secondary-foreground border border-border hover:bg-accent hover:-translate-y-0.5',
        outline:
          'border border-border bg-transparent text-foreground hover:bg-surface-elevated hover:border-[color:var(--accent-blue)] hover:-translate-y-0.5',
        ghost: 'bg-transparent text-foreground hover:bg-surface-elevated',
        link: 'text-accent-blue underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-11 px-6 has-[>svg]:px-5',
        sm: 'h-9 px-4 text-[13px]',
        lg: 'h-13 px-8 text-base',
        icon: 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<'button'> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'button'
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
