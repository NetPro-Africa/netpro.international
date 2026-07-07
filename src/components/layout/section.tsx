import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/motion/scroll-reveal'

/** Centered content container with consistent gutters. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-6 lg:px-8', className)} {...props} />
}

/** Vertical rhythm wrapper for a page section. */
export function Section({ className, ...props }: ComponentProps<'section'>) {
  return <section className={cn('relative py-24 md:py-32', className)} {...props} />
}

type SectionHeadingProps = {
  title: React.ReactNode
  lead?: string
  align?: 'left' | 'center'
  className?: string
}

/**
 * Stacked section header (title over optional lead). Never a split header.
 * Reveals on scroll.
 */
export function SectionHeading({ title, lead, align = 'left', className }: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      <h2 className="max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {lead ? (
        <p className={cn('max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg')}>
          {lead}
        </p>
      ) : null}
    </Reveal>
  )
}
