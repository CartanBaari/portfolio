'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

const testimonials = [
  {
    quote:
      'He understood our stations better than some of our managers. The ERP replaced three spreadsheets and a lot of late nights — and our month-end now closes in a day.',
    name: 'Operations Director',
    org: 'Habraac Petroleum',
  },
  {
    quote:
      'Parents finally see who we are before they visit. Apply and login sit where families expect them, and the site feels as careful as the classroom.',
    name: 'School Administrator',
    org: 'Banadir Elite School',
  },
  {
    quote:
      'Donors can see the programs — eye care, orphans, limb defects, burns — and the impact, without a long explanation. The donate path is obvious.',
    name: 'Program Lead',
    org: 'Horyaal Hospital Foundation',
  },
]

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const t = testimonials[index]
  const go = (dir: number) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section className="relative overflow-hidden border-y border-border">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/2 size-[520px] -translate-y-1/2 rounded-full bg-violet/15 blur-[140px]"
      />
      <div className="container-x relative grid gap-12 py-28 md:py-36 lg:grid-cols-12">
        <Reveal className="flex flex-col justify-between gap-10 lg:col-span-3">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">06</span>Kind words
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:border-lime hover:text-signal"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex size-12 items-center justify-center rounded-full border border-border transition-colors hover:border-lime hover:text-signal"
            >
              <ArrowRight className="size-4" />
            </button>
            <span className="ml-3 text-sm text-muted-foreground" aria-live="polite">
              0{index + 1} / 0{testimonials.length}
            </span>
          </div>
        </Reveal>

        <div className="min-h-[320px] lg:col-span-9">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span aria-hidden="true" className="font-display text-7xl leading-none text-signal">
                {'“'}
              </span>
              <blockquote className="mt-2 font-display text-2xl font-normal leading-snug tracking-tight md:text-4xl">
                {t.quote}
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="h-px w-10 bg-foreground/25" aria-hidden="true" />
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="text-sm text-muted-foreground">{t.org}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
