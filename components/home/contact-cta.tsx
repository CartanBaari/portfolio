import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { Availability } from '@/components/site/availability'
import { site } from '@/lib/site'

export function ContactCta() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[420px] w-[900px] -translate-x-1/2 translate-y-1/2 rounded-full bg-violet/30 blur-[160px]"
      />
      <div className="container-x relative py-32 md:py-48">
        <Reveal className="flex flex-col gap-10">
          <Availability />
          <h2 className="font-display text-[clamp(3rem,9vw,9rem)] font-medium uppercase leading-[0.9] tracking-[-0.04em]">
            {"Let's build"}
            <br />
            something <span className="text-signal">meaningful.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-16 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
            Have a product idea, a system that needs rebuilding, or a team that needs another engineer? I would love to
            hear about it.
          </p>
          <div className="flex items-center gap-8">
            <a href={`mailto:${site.email}`} className="hidden text-muted-foreground transition-colors hover:text-foreground md:block">
              {site.email}
            </a>
            <Link
              href="/contact"
              className="group flex size-36 shrink-0 flex-col items-center justify-center gap-2 rounded-full bg-lime text-ink transition-transform duration-500 hover:scale-105 md:size-44"
            >
              <ArrowUpRight className="size-7 transition-transform duration-500 group-hover:rotate-45" aria-hidden="true" />
              <span className="font-display text-lg font-medium">Contact Me</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
