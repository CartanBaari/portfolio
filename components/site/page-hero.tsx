import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'


type PageHeroProps = {
  label: string
  lines: { text: string; accent?: boolean }[]
  description?: string
  children?: React.ReactNode
}

export function PageHero({ label, lines, description, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_20%_0%,black,transparent_65%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 size-[520px] rounded-full bg-violet/20 blur-[140px]"
      />
      <div className="container-x relative pb-20 pt-16 md:pb-28 md:pt-24">
        <p
          className={cn('reveal', "eyebrow")}
          style={{ '--reveal-delay': '0s', '--reveal-y': '10px' } as CSSProperties}
        >
          {label}
        </p>
        <h1 className="mt-8 font-display text-[clamp(2.75rem,8vw,7.5rem)] font-medium uppercase leading-[0.92] tracking-[-0.035em]">
          {lines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-1">
              <span
                className={cn('reveal-line', line.accent ? 'block text-signal' : 'block')}
                style={{ '--reveal-delay': `${0.1 + i * 0.08}s` } as CSSProperties}
              >
                {line.text}
              </span>
            </span>
          ))}
        </h1>
        {(description || children) && (
          <div
            className={cn('reveal', "mt-12 grid gap-10 lg:grid-cols-12")}
            style={{ '--reveal-delay': '0.4s', '--reveal-y': '14px' } as CSSProperties}
          >
            {description && (
              <p className="text-lg leading-relaxed text-muted-foreground md:text-xl lg:col-span-6 lg:col-start-7">
                {description}
              </p>
            )}
            {children && <div className="lg:col-span-12">{children}</div>}
          </div>
        )}
      </div>
    </section>
  )
}
