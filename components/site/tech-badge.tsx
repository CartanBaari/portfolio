import { cn } from '@/lib/utils'

export function TechBadge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border px-3 py-1 text-[13px] text-muted-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function TechList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-2', className)} aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>
          <TechBadge>{t}</TechBadge>
        </li>
      ))}
    </ul>
  )
}
