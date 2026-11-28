import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { ProjectArchive } from '@/components/projects/project-archive'
import { ContactCta } from '@/components/home/contact-cta'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Case studies: Horyaal Hospital Foundation, Banadir Elite School, and Habraac Petroleum.',
}

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        label="Project archive"
        lines={[{ text: 'Selected' }, { text: 'work & systems.', accent: true }]}
        description="Three products in production — a hospital foundation, a school, and a petroleum station system."
      />
      <ProjectArchive />
      <ContactCta />
    </>
  )
}
