import { techStack } from '@/lib/site'
import { Reveal } from '@/components/site/reveal'

export function TechStack() {
  return (
    <section className="container-x pb-28 md:pb-40">
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">04</span>Technology
          </p>
          <h2 className="mt-6 text-3xl font-medium tracking-tight md:text-4xl">The toolkit.</h2>
          <p className="mt-4 max-w-xs leading-relaxed text-muted-foreground">
            Chosen for stability, ecosystem, and long-term maintainability.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4 lg:col-span-9">
          {techStack.map((group, i) => (
            <Reveal key={group.group} delay={i * 0.08} className="bg-background p-6 md:p-8">
              <h3 className="text-sm text-muted-foreground">{group.group}</h3>
              <ul className="mt-8 flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item} className="font-display text-lg tracking-tight md:text-xl">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
