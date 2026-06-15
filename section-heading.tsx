import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  invert?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  invert = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('mx-auto max-w-2xl text-center', className)}>
      <p
        className={cn(
          'inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest',
          invert ? 'text-primary-foreground/80' : 'text-primary',
        )}
      >
        <span
          className={cn(
            'h-px w-6',
            invert ? 'bg-primary-foreground/40' : 'bg-primary/40',
          )}
          aria-hidden="true"
        />
        {eyebrow}
        <span
          className={cn(
            'h-px w-6',
            invert ? 'bg-primary-foreground/40' : 'bg-primary/40',
          )}
          aria-hidden="true"
        />
      </p>
      <h2
        className={cn(
          'mt-4 font-heading text-3xl font-bold tracking-tight text-balance md:text-4xl lg:text-[2.75rem] lg:leading-[1.1]',
          invert ? 'text-primary-foreground' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mx-auto mt-4 max-w-xl leading-relaxed text-pretty',
            invert ? 'text-primary-foreground/80' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
