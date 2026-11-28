import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { BlogIndex } from '@/components/blog/blog-index'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles on software engineering, architecture, databases, and building products.',
}

export default function BlogsPage() {
  return (
    <>
      <PageHero
        label="Blog"
        lines={[{ text: 'Thoughts on' }, { text: 'building software.', accent: true }]}
        description="Practical writing about engineering, architecture, and the lessons that come from shipping real systems."
      />
      <BlogIndex />
    </>
  )
}
