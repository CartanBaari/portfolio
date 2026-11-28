import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { getProject, projects } from '@/lib/projects'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { ProjectMedia } from '@/components/site/project-media'
import { TechList } from '@/components/site/tech-badge'
import { Reveal } from '@/components/site/reveal'
import { ContactCta } from '@/components/home/contact-cta'

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return { title: project.title, description: project.description }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  const facts = [
    { label: 'Role', value: project.role },
    { label: 'Category', value: project.category },
    { label: 'Year', value: project.year },
    { label: 'Status', value: project.status },
  ]

  return (
    <article>
      <header className="container-x pb-14 pt-12 md:pt-20">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/projects', label: 'Projects' }, { label: project.title }]} />
        <Reveal className="mt-12 grid gap-10 lg:grid-cols-12">
          <h1 className="font-display text-[clamp(2.5rem,6.5vw,6rem)] font-medium leading-[0.95] tracking-[-0.035em] lg:col-span-8">
            {project.title}
          </h1>
          <p className="self-end text-lg leading-relaxed text-muted-foreground lg:col-span-4">{project.description}</p>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 border-t border-border md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-border py-6 md:border-b-0 md:pr-6">
                <dt className="text-sm text-muted-foreground">{f.label}</dt>
                <dd className="mt-2">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </header>

      <Reveal className="container-x">
        <ProjectMedia src={project.image} alt={project.imageAlt} className="aspect-[4/3] md:aspect-[21/10]" sizes="100vw" priority />
      </Reveal>

      <section className="container-x grid gap-16 py-28 md:py-36 lg:grid-cols-12">
        <Reveal className="lg:col-span-3">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">01</span>Challenge
          </p>
        </Reveal>
        <Reveal delay={0.05} className="lg:col-span-8 lg:col-start-5">
          <p className="font-display text-2xl leading-snug tracking-tight md:text-4xl">{project.challenge}</p>
        </Reveal>

        <Reveal className="lg:col-span-3">
          <p className="eyebrow">
            <span className="mr-3 font-display text-signal">02</span>Solution
          </p>
        </Reveal>
        <Reveal delay={0.05} className="lg:col-span-8 lg:col-start-5">
          <p className="text-lg leading-relaxed text-muted-foreground md:text-xl">{project.solution}</p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface/40">
        <div className="container-x grid gap-16 py-28 md:py-36 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow">
              <span className="mr-3 font-display text-signal">03</span>Key features
            </p>
            <ul className="mt-10 flex flex-col">
              {project.features.map((f) => (
                <li key={f} className="flex gap-4 border-b border-border py-5 leading-relaxed">
                  <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <div className="flex flex-col gap-16 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 font-display text-signal">04</span>Outcomes
              </p>
              <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border">
                {project.outcomes.map((o) => (
                  <div key={o.label} className="flex flex-col gap-3 bg-background p-7">
                    <dd className="order-1 font-display text-4xl font-medium tracking-tight text-signal md:text-5xl">{o.value}</dd>
                    <dt className="order-2 text-sm text-muted-foreground">{o.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal>
              <p className="eyebrow">
                <span className="mr-3 font-display text-signal">05</span>Stack
              </p>
              <TechList items={project.tech} className="mt-8" />
            </Reveal>
          </div>
        </div>
      </section>

      {next && next.slug !== project.slug && (
        <Reveal className="container-x py-28 md:py-36">
          <Link href={`/projects/${next.slug}`} className="group grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="eyebrow">Next project</p>
              <h2 className="mt-6 flex items-center gap-5 font-display text-4xl font-medium tracking-tight transition-colors group-hover:text-signal md:text-6xl">
                {next.title}
                <ArrowRight className="size-8 shrink-0 transition-transform duration-500 group-hover:translate-x-2" aria-hidden="true" />
              </h2>
            </div>
            <ProjectMedia src={next.image} alt={next.imageAlt} className="aspect-[16/10] lg:col-span-5 lg:col-start-8" sizes="40vw" />
          </Link>
        </Reveal>
      )}

      <ContactCta />
    </article>
  )
}
