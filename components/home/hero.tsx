import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cn } from '@/lib/utils'
import { ButtonLink } from '@/components/site/button-link'
import { SocialLinks } from '@/components/site/social-links'
import { Availability } from '@/components/site/availability'
import { site } from '@/lib/site'


const headline: { text: string; accent?: boolean }[] = [
  { text: 'I build' },
  { text: 'digital products', accent: true },
  { text: 'that solve' },
  { text: 'real problems.', accent: true },
]

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 size-[640px] rounded-full bg-violet/25 blur-[140px]"
      />

      <div className="container-x relative grid gap-16 pb-24 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-24">
        <div className="flex flex-col justify-between gap-14 lg:col-span-7">
          <div>
            <div
              className={cn('reveal', "flex flex-wrap items-center gap-x-6 gap-y-3")}
              style={{ '--reveal-delay': '0s', '--reveal-y': '12px' } as CSSProperties}
            >
              <span className="eyebrow">{site.role}</span>
              <Availability className="sm:hidden xl:hidden" />
            </div>

            <h1 className="mt-8 font-display text-[clamp(2.75rem,7.2vw,6.75rem)] font-medium uppercase leading-[0.92] tracking-[-0.035em]">
              {headline.map((line, i) => (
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
          </div>

          <div
            className={cn('reveal', "grid gap-10 md:grid-cols-[1fr_auto] md:items-end")}
            style={{ '--reveal-delay': '0.5s', '--reveal-y': '16px' } as CSSProperties}
          >
            <div className="max-w-lg">
              <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">
                I design and engineer modern digital experiences, scalable applications, and software systems that
                turn complex ideas into practical solutions.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="/projects">Explore Projects</ButtonLink>
                <ButtonLink href="/about" variant="secondary" arrow={false}>
                  About Me
                </ButtonLink>
              </div>
            </div>
            <SocialLinks />
          </div>
        </div>

        <figure
          className={cn('reveal', 'relative lg:col-span-5')}
          style={{ '--reveal-delay': '0.2s', '--reveal-y': '0px' } as CSSProperties}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 rounded-full bg-lime/20 blur-[90px]"
          />
          <div className="relative mx-auto aspect-[4/5] max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-px rounded-[2.15rem] bg-gradient-to-b from-lime via-white/20 to-violet"
            />
            <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-white">
              <Image
                src="/images/hero-portrait.jpg"
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="origin-[center_30%] scale-[1.12] object-cover object-[center_28%]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink via-ink/75 to-transparent" />
            </div>
            <figcaption className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
              <span>
                <span className="text-xs font-medium uppercase tracking-[0.18em] text-lime">Available</span>
                <span className="mt-1 block text-lg font-medium tracking-tight text-white">{site.name}</span>
                <span className="mt-0.5 block text-sm text-white/70">{site.role}</span>
              </span>
              <span className="font-display text-lime">{'{ build }'}</span>
            </figcaption>
          </div>
          <div
            aria-hidden="true"
            className="absolute -left-4 top-16 hidden h-28 w-px bg-lime lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 hidden size-16 rounded-tr-[2.5rem] border-r border-t border-lime/70 lg:block"
          />
        </figure>
      </div>
    </section>
  )
}
