import { cn } from '@/lib/utils'
import { Reveal } from './reveal'

type SectionHeadingProps = {
  index?: string
  label: string
  title: React.ReactNode
  description?: string
  className?: string
  aside?: React.ReactNode
}

export function SectionHeading({ index, label, title, description, className, aside }: SectionHeadingProps) {
  return (
    <Reveal className={cn('grid gap-8 border-t border-border pt-8 lg:grid-cols-12 lg:gap-12', className)}>
      <div className="flex items-center gap-3 lg:col-span-3 lg:items-start">
        {index && <span className="font-display text-sm text-signal">{index}</span>}
        <span className="eyebrow">{label}</span>
      </div>
      <div className="lg:col-span-6">
        <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-5xl">{title}</h2>
        {description && <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {aside && <div className="flex items-end lg:col-span-3 lg:justify-end">{aside}</div>}
    </Reveal>
  )
}
