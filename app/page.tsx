import { HomeHero } from '@/components/home/hero'
import { Stats } from '@/components/home/stats'
import { FeaturedProjects } from '@/components/home/featured-projects'
import { AboutPreview } from '@/components/home/about-preview'
import { Services } from '@/components/home/services'
import { TechStack } from '@/components/home/tech-stack'
import { BlogPreview } from '@/components/home/blog-preview'
import { Testimonials } from '@/components/home/testimonials'
import { ContactCta } from '@/components/home/contact-cta'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Stats />
      <FeaturedProjects />
      <AboutPreview />
      <Services />
      <TechStack />
      <Testimonials />
      <BlogPreview />
      <ContactCta />
    </>
  )
}
