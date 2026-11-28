import Image from 'next/image'
import { Reveal } from '@/components/site/reveal'
import { site } from '@/lib/site'

export function AboutStory() {
  return (
    <section className="container-x grid gap-14 pb-28 md:pb-40 lg:grid-cols-12 lg:gap-10">
      <Reveal className="lg:col-span-5">
        <figure className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-lime/40 bg-white">
          <Image
            src="/images/hero-portrait.jpg"
            alt={`Portrait of ${site.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="origin-[center_30%] scale-[1.08] object-cover object-[center_28%]"
          />
          <figcaption className="absolute inset-x-5 bottom-5 flex items-center justify-between rounded-full border border-white/15 bg-ink/70 px-5 py-3 text-sm text-white backdrop-blur-md">
            <span>{site.name}</span>
            <span className="text-white/70">{site.timezone}</span>
          </figcaption>
        </figure>
      </Reveal>

      <div className="flex flex-col gap-10 lg:col-span-6 lg:col-start-7 lg:pt-10">
        <Reveal>
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">01</span>Story
          </p>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="font-display text-2xl leading-snug tracking-tight md:text-3xl">
            I started writing code to automate small, boring tasks. I kept writing it because I loved watching software
            remove friction from real people&apos;s work.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6 text-lg leading-relaxed text-muted-foreground">
          <p>
            Today I build full-stack products people actually run: a petroleum station system, a school platform, and
            a hospital foundation site. My work spans data models, APIs, and the interfaces people use every day.
          </p>
          <p>
            I like problems with real constraints: messy operational data, multiple user roles, money that has to
            reconcile, and teams that cannot afford downtime. That is where careful engineering makes the biggest
            difference.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
