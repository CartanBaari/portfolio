'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Search } from 'lucide-react'
import { formatDate, postCategories, sortedPosts } from '@/lib/posts'
import { cn } from '@/lib/utils'

const filters = ['All', ...postCategories] as const
type Filter = (typeof filters)[number]

export function BlogIndex() {
  const [active, setActive] = useState<Filter>('All')
  const [query, setQuery] = useState('')

  const featured = sortedPosts.find((p) => p.featured) ?? sortedPosts[0]
  const q = query.trim().toLowerCase()
  const list = sortedPosts.filter(
    (p) =>
      (active === 'All' || p.category === active) &&
      (!q || p.title.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q))),
  )

  return (
    <>
      {featured && (
        <section className="container-x pb-24">
          <Link href={`/blogs/${featured.slug}`} className="group grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-border lg:col-span-7">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 58vw, 100vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <span className="absolute left-5 top-5 rounded-full bg-lime px-4 py-1.5 text-sm font-medium text-ink">
                Featured
              </span>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="text-signal">{featured.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                <span aria-hidden="true">·</span>
                <span>{featured.readingTime} min</span>
              </div>
              <h2 className="font-display text-3xl font-medium leading-tight tracking-tight transition-colors group-hover:text-signal md:text-5xl">
                {featured.title}
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{featured.excerpt}</p>
              <span className="inline-flex items-center gap-2 font-medium">
                Read article <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </section>
      )}

      <section className="container-x pb-28 md:pb-40">
        <div className="flex flex-col gap-5 border-y border-border py-6 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter articles by category" className="flex flex-wrap gap-2">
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
          <label className="relative block lg:w-72">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title or tag"
              className="h-11 w-full rounded-full border border-border bg-surface pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-lime"
            />
          </label>
        </div>

        {list.length === 0 ? (
          <p className="py-24 text-center text-muted-foreground">No articles match that search yet.</p>
        ) : (
          <ul>
            {list.map((p) => (
              <li key={p.slug} className="border-b border-border">
                <Link href={`/blogs/${p.slug}`} className="group grid gap-6 py-10 md:grid-cols-12 md:items-center md:gap-8">
                  <time dateTime={p.date} className="text-sm text-muted-foreground md:col-span-2">
                    {formatDate(p.date)}
                  </time>
                  <div className="md:col-span-6">
                    <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-signal md:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{p.excerpt}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3">
                    <span className="rounded-full border border-violet/40 bg-violet/10 px-3 py-1 text-xs text-violet-soft">
                      {p.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{p.readingTime} min read</span>
                  </div>
                  <div className="relative hidden aspect-square overflow-hidden rounded-2xl md:col-span-1 md:block">
                    <Image src={p.image} alt="" fill sizes="96px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
