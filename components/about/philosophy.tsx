import { Reveal } from '@/components/site/reveal'

const principles = [
  { title: 'Understand deeply', text: 'Spend time with the people and processes before touching the code.' },
  { title: 'Model the truth', text: 'Get the data model right and most of the application follows.' },
  { title: 'Keep it boring', text: 'Prefer proven tools and plain code that the next engineer can read.' },
  { title: 'Measure outcomes', text: 'Success is fewer errors and saved hours, not lines of code shipped.' },
]

export function Philosophy() {
  return (
    <section className="border-y border-border bg-surface/40">
      <div className="container-x py-28 md:py-36">
        <Reveal className="grid gap-10 lg:grid-cols-12">
          <p className="eyebrow lg:col-span-3">
            <span className="mr-3 font-display text-signal">02</span>Philosophy
          </p>
          <h2 className="text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl lg:col-span-9">
            Good software feels <span className="text-signal">inevitable</span> — like it could not have been built any
            other way.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:ml-[25%] lg:grid-cols-4">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="flex min-h-56 flex-col justify-between gap-10 bg-background p-7">
              <span className="font-display text-sm text-muted-foreground">0{i + 1}</span>
              <div>
                <h3 className="text-xl font-medium">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
