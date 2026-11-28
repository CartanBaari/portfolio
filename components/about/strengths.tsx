import { Reveal } from '@/components/site/reveal'
import { techStack } from '@/lib/site'

const strengths = [
  'System architecture',
  'Data modelling',
  'API design',
  'Interface engineering',
  'Business logic',
  'Performance',
]

const workingStyle = [
  { title: 'Async-friendly', text: 'Clear written updates, documented decisions, and no surprises.' },
  { title: 'Small, steady releases', text: 'Frequent deploys so feedback arrives early and risk stays low.' },
  { title: 'Honest estimates', text: 'Trade-offs explained plainly so you can decide with confidence.' },
]

export function Strengths() {
  return (
    <section className="border-t border-border">
      <div className="container-x grid gap-20 py-28 md:py-36 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">
              <span className="mr-3 font-display text-signal">04</span>Strengths
            </p>
          </Reveal>
          <ul className="mt-10">
            {strengths.map((s, i) => (
              <Reveal key={s} delay={i * 0.04}>
                <li className="group flex items-baseline justify-between border-b border-border py-5">
                  <span className="font-display text-3xl tracking-tight transition-colors duration-300 group-hover:text-signal md:text-4xl">
                    {s}
                  </span>
                  <span className="text-sm text-muted-foreground">0{i + 1}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-20 lg:col-span-5 lg:col-start-8">
          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 font-display text-signal">05</span>Working style
              </p>
            </Reveal>
            <div className="mt-10 flex flex-col gap-8">
              {workingStyle.map((w, i) => (
                <Reveal key={w.title} delay={i * 0.06} className="rounded-3xl border border-border bg-surface p-7">
                  <h3 className="text-xl font-medium">{w.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{w.text}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div>
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 font-display text-signal">06</span>Technologies
              </p>
            </Reveal>
            <Reveal delay={0.05} className="mt-8 flex flex-col gap-5">
              {techStack.map((g) => (
                <div key={g.group} className="grid grid-cols-[110px_1fr] gap-4 border-b border-border pb-5">
                  <span className="text-sm text-muted-foreground">{g.group}</span>
                  <span className="leading-relaxed">{g.items.join(', ')}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
