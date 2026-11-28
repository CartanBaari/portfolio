import { Database, Layers, MonitorSmartphone, Server } from 'lucide-react'
import { SectionHeading } from '@/components/site/section-heading'
import { Reveal } from '@/components/site/reveal'

const services = [
  {
    icon: MonitorSmartphone,
    title: 'Frontend Development',
    text: 'Fast, accessible, responsive interfaces with React and Next.js — built from a thoughtful design system.',
  },
  {
    icon: Server,
    title: 'Backend Engineering',
    text: 'Reliable APIs and business logic in Python and Django, designed for clarity, testing, and change.',
  },
  {
    icon: Database,
    title: 'Database & Systems',
    text: 'Data models that reflect the business, with PostgreSQL and MySQL tuned for integrity and performance.',
  },
  {
    icon: Layers,
    title: 'Full-stack Product Development',
    text: 'End-to-end ownership, from discovery and architecture to deployment and continuous improvement.',
  },
]

export function Services() {
  return (
    <section className="container-x py-28 md:py-40">
      <SectionHeading
        index="03"
        label="Services"
        title="What I can build with you."
        description="Focused engineering across the stack — whether you need one layer or the whole product."
      />

      <ul className="mt-20 border-b border-border">
        {services.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={i * 0.06}>
            <li className="group relative grid gap-4 border-t border-border py-10 transition-colors duration-500 md:grid-cols-12 md:items-center md:gap-8 md:py-12">
              <span className="text-sm text-muted-foreground md:col-span-1">0{i + 1}</span>
              <div className="flex items-center gap-5 md:col-span-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-500 group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                  {title}
                </h3>
              </div>
              <p className="leading-relaxed text-muted-foreground md:col-span-5">{text}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
