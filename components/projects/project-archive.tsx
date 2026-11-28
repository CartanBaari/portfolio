'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { projectCategories, projects } from '@/lib/projects'
import { ProjectMedia } from '@/components/site/project-media'
import { TechList } from '@/components/site/tech-badge'
import { cn } from '@/lib/utils'

const filters = ['All', ...projectCategories] as const
type Filter = (typeof filters)[number]

const spans = ['lg:col-span-7', 'lg:col-span-5 lg:mt-32', 'lg:col-span-5', 'lg:col-span-7 lg:-mt-24']

export function ProjectArchive() {
  const [active, setActive] = useState<Filter>('All')
  const visible = active === 'All' ? projects : projects.filter((p) => p.category === active)

  return (
    <section className="container-x pb-28 md:pb-40">
      <div className="flex flex-col gap-6 border-y border-border py-6 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              aria-pressed={active === f}
              className={cn(
                'h-10 rounded-full border px-5 text-sm transition-colors',
                active === f
                  ? 'border-lime bg-lime text-ink'
                  : 'border-border text-muted-foreground hover:border-foreground/25 hover:text-foreground',
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>
      </div>

      <motion.ul layout className="mt-20 grid gap-x-10 gap-y-24 lg:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={cn(spans[i % spans.length])}
            >
              <Link href={`/projects/${p.slug}`} className="group flex flex-col gap-6">
                <ProjectMedia
                  src={p.image}
                  alt={p.imageAlt}
                  className={i % 4 === 0 || i % 4 === 3 ? 'aspect-[16/11]' : 'aspect-[4/5]'}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                />
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="text-signal">{p.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.status}</span>
                    </div>
                    <h2 className="mt-3 text-2xl font-medium tracking-tight md:text-3xl">{p.title}</h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{p.description}</p>
                  </div>
                  <span className="mt-1 flex size-12 shrink-0 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-lime group-hover:bg-lime group-hover:text-ink">
                    <ArrowUpRight className="size-5" aria-hidden="true" />
                  </span>
                </div>
                <TechList items={p.tech} />
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}
