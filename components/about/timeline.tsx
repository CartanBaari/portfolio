import { Reveal } from '@/components/site/reveal'

const milestones = [
  {
    period: '2025 — Now',
    title: 'Lead Full-Stack Engineer',
    place: 'Habraac Petroleum',
    text: 'Building the station dashboard for sales, stock, fuel, shifts, expenses, and daily reporting.',
  },
  {
    period: '2025',
    title: 'Full-Stack Engineer',
    place: 'Banadir Elite School',
    text: 'Shipped the school site families use to understand academics, character, and how to apply.',
  },
  {
    period: '2024 — 2025',
    title: 'Frontend Engineer',
    place: 'Horyaal Hospital Foundation',
    text: 'Designed and built the public site for eye care, orphan health, limb defects, and burn support.',
  },
  {
    period: '2021 — 2023',
    title: 'Computer Science & first products',
    place: 'Self-directed and formal study',
    text: 'Learned the fundamentals, shipped first REST APIs, and fell in love with Django and React.',
  },
]

export function Timeline() {
  return (
    <section className="container-x py-28 md:py-40">
      <div className="grid gap-14 lg:grid-cols-12">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">03</span>Journey
          </p>
          <h2 className="mt-6 text-4xl font-medium tracking-tight md:text-5xl">Experience & milestones.</h2>
        </Reveal>

        <ol className="relative border-l border-border lg:col-span-7 lg:col-start-6">
          {milestones.map((m, i) => (
            <Reveal key={m.period} delay={i * 0.06}>
              <li className="relative pb-16 pl-10 last:pb-0 md:pl-14">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-background ${i === 0 ? 'bg-lime' : 'bg-foreground/25'}`}
                />
                <p className="text-sm text-muted-foreground">{m.period}</p>
                <h3 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">{m.title}</h3>
                <p className="mt-1 text-violet-soft">{m.place}</p>
                <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{m.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
