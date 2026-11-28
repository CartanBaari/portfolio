import { Reveal } from '@/components/site/reveal'

const stats = [
  { value: '25', suffix: '+', label: 'Projects Built' },
  { value: '15', suffix: '+', label: 'Technologies' },
  { value: '10', suffix: '', label: 'Systems Developed' },
  { value: 'Full', suffix: '-stack', label: 'Engineering Focus' },
]

export function Stats() {
  return (
    <section aria-label="At a glance" className="container-x">
      <dl className="grid grid-cols-2 border-y border-border lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 0.08}
            className="flex flex-col gap-3 border-border px-2 py-10 odd:border-r md:px-8 lg:border-r lg:py-14 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0"
          >
            <dt className="order-2 text-[15px] text-muted-foreground">{s.label}</dt>
            <dd className="order-1 font-display text-5xl font-medium tracking-tight md:text-6xl">
              {s.value}
              <span className="text-signal">{s.suffix}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
