import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { featuredProjects, type Project } from '@/lib/projects'
import { SectionHeading } from '@/components/site/section-heading'
import { ButtonLink } from '@/components/site/button-link'
import { ProjectMedia } from '@/components/site/project-media'
import { TechList } from '@/components/site/tech-badge'
import { Reveal } from '@/components/site/reveal'

function CaseStudyLink({ project }: { project: Project }) {
  return (
    <span className="inline-flex items-center gap-2 text-[15px] font-medium text-foreground transition-colors group-hover:text-signal">
      View Case Study
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      <span className="sr-only">for {project.title}</span>
    </span>
  )
}

function Meta({ index, project }: { index: number; project: Project }) {
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <span className="font-display text-signal">0{index + 1}</span>
      <span className="h-px w-8 bg-foreground/15" aria-hidden="true" />
      <span>{project.category}</span>
      <span aria-hidden="true">·</span>
      <span>{project.year}</span>
    </div>
  )
}

export function FeaturedProjects() {
  const [first, second, third] = featuredProjects

  return (
    <section className="container-x py-28 md:py-40">
      <SectionHeading
        index="01"
        label="Selected Projects"
        title={
          <>
            Care, education, and <span className="text-muted-foreground">station operations.</span>
          </>
        }
        aside={
          <ButtonLink href="/projects" variant="secondary" size="sm">
            All projects
          </ButtonLink>
        }
      />

      <div className="mt-20 flex flex-col gap-28 md:gap-40">
        {first && (
          <Reveal>
            <Link href={`/projects/${first.slug}`} className="group block">
              <ProjectMedia src={first.image} alt={first.imageAlt} className="aspect-[4/3] md:aspect-[21/10]" sizes="100vw" />
              <div className="mt-10 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <Meta index={0} project={first} />
                </div>
                <div className="lg:col-span-5">
                  <h3 className="text-3xl font-medium tracking-tight md:text-4xl">{first.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{first.description}</p>
                </div>
                <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:items-end">
                  <TechList items={first.tech} className="lg:justify-end" />
                  <CaseStudyLink project={first} />
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {second && (
          <Reveal>
            <Link href={`/projects/${second.slug}`} className="group grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="order-2 flex flex-col gap-6 lg:order-1 lg:col-span-4 lg:pb-10">
                <Meta index={1} project={second} />
                <h3 className="text-3xl font-medium tracking-tight md:text-4xl">{second.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{second.description}</p>
                <TechList items={second.tech} />
                <CaseStudyLink project={second} />
              </div>
              <ProjectMedia
                src={second.image}
                alt={second.imageAlt}
                className="order-1 aspect-[4/3] lg:order-2 lg:col-span-7 lg:col-start-6 lg:aspect-[5/4]"
              />
            </Link>
          </Reveal>
        )}

        {third && (
          <Reveal>
            <Link href={`/projects/${third.slug}`} className="group grid gap-10 lg:grid-cols-12">
              <ProjectMedia
                src={third.image}
                alt={third.imageAlt}
                className="aspect-square lg:col-span-5 lg:col-start-2"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <div className="flex flex-col justify-center gap-6 lg:col-span-5 lg:col-start-8">
                <Meta index={2} project={third} />
                <h3 className="font-display text-4xl font-medium tracking-tight md:text-6xl">{third.title}</h3>
                <p className="text-lg leading-relaxed text-muted-foreground">{third.description}</p>
                <TechList items={third.tech} />
                <CaseStudyLink project={third} />
              </div>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  )
}
