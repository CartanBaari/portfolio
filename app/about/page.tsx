import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { AboutStory } from '@/components/about/story'
import { Philosophy } from '@/components/about/philosophy'
import { Timeline } from '@/components/about/timeline'
import { Strengths } from '@/components/about/strengths'
import { ContactCta } from '@/components/home/contact-cta'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story, philosophy, experience, and working style of a full-stack software engineer.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About me"
        lines={[{ text: 'Engineering' }, { text: 'with purpose,', accent: true }, { text: 'built for people.' }]}
        description="I'm a software engineer and full-stack developer who turns complicated business problems into calm, dependable software."
      />
      <AboutStory />
      <Philosophy />
      <Timeline />
      <Strengths />
      <ContactCta />
    </>
  )
}
