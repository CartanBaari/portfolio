import type { Metadata } from 'next'
import { Clock, Mail, MapPin } from 'lucide-react'
import { PageHero } from '@/components/site/page-hero'
import { ContactForm } from '@/components/contact/contact-form'
import { SocialLinks } from '@/components/site/social-links'
import { Availability } from '@/components/site/availability'
import { Reveal } from '@/components/site/reveal'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Start a project, discuss a role, or just say hello.',
}

export default function ContactPage() {
  const details = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: 'Location', value: site.location },
    { icon: Clock, label: 'Response time', value: site.responseTime },
  ]

  return (
    <>
      <PageHero label="Contact" lines={[{ text: "Let's start" }, { text: 'a conversation.', accent: true }]} />

      <section className="container-x grid gap-20 pb-28 md:pb-40 lg:grid-cols-12 lg:gap-10">
        <Reveal className="flex flex-col gap-12 lg:col-span-4">
          <Availability />
          <ul className="flex flex-col">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex gap-5 border-b border-border py-6 first:border-t">
                <Icon className="mt-1 size-5 shrink-0 text-signal" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block text-lg transition-colors hover:text-signal">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-lg">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <div>
            <p className="mb-4 text-sm text-muted-foreground">Elsewhere</p>
            <SocialLinks />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <div className="rounded-[2rem] border border-border bg-surface/60 p-8 md:p-12">
            <h2 className="font-display text-3xl font-medium tracking-tight md:text-4xl">Tell me about your project.</h2>
            <p className="mt-3 text-muted-foreground">Share as much or as little as you like — I read every message.</p>
            <div className="mt-12">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
