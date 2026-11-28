'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { navItems, site } from '@/lib/site'
import { Logo } from './navbar'
import { SocialLinks } from './social-links'

export function Footer() {
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <footer className="border-t border-border">
      <div className="container-x grid gap-14 py-16 md:grid-cols-12 md:py-20">
        <div className="flex flex-col gap-6 md:col-span-5">
          <Logo />
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            {site.role}. Designing and engineering software that turns complex ideas into practical products.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="w-fit font-display text-2xl tracking-tight transition-colors hover:text-signal md:text-3xl"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="eyebrow mb-5">Navigate</p>
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-foreground/80 transition-colors hover:text-signal">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-5 md:col-span-4 md:items-end">
          <p className="eyebrow">Elsewhere</p>
          <SocialLinks />
        </div>
      </div>

      <div className="container-x flex flex-col gap-4 border-t border-border py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <button
          type="button"
          onClick={toTop}
          className="group flex w-fit items-center gap-3 transition-colors hover:text-foreground"
        >
          Back to top
          <span className="flex size-9 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:-translate-y-1 group-hover:border-lime group-hover:text-signal">
            <ArrowUp className="size-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </footer>
  )
}
