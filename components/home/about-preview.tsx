import { Reveal } from '@/components/site/reveal'
import { ButtonLink } from '@/components/site/button-link'

const beliefs = [
  { title: 'Problems before tools', text: 'The right stack comes after a clear understanding of what needs solving.' },
  { title: 'Clarity is a feature', text: 'Readable code and obvious interfaces outlast clever ones.' },
  { title: 'Ship, learn, refine', text: 'Real users teach more than any plan. I build to iterate.' },
]

export function AboutPreview() {
  return (
    <section className="relative border-y border-border bg-surface/40">
      <div className="container-x grid gap-16 py-28 md:py-36 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">02</span>About
          </p>
        </Reveal>

        <div className="lg:col-span-9">
          <Reveal>
            <p className="font-display text-3xl font-normal leading-[1.2] tracking-tight md:text-5xl">
              {"I'm a software engineer who cares about the whole product — "}
              <span className="text-muted-foreground">
                from the database schema to the last pixel. I build full-stack systems for businesses that need
                software they can rely on every single day.
              </span>
            </p>
          </Reveal>

          <ol className="mt-20 grid gap-10 md:grid-cols-3 md:gap-8">
            {beliefs.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.1} className="border-t border-border pt-6">
                <li>
                  <span className="text-sm text-muted-foreground">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-medium">{b.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{b.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-16">
            <ButtonLink href="/about" variant="secondary">
              More about me
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
