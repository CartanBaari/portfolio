import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Availability({ className, label = site.availabilityLabel }: { className?: string; label?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-sm text-muted-foreground', className)}>
      <span className="relative flex size-2" aria-hidden="true">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime opacity-60 motion-reduce:animate-none" />
        <span className="relative inline-flex size-2 rounded-full bg-lime" />
      </span>
      {label}
    </span>
  )
}
