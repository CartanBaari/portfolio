import Link from 'next/link'
import Image from 'next/image'
import { sortedPosts } from '@/lib/posts'
import { SectionHeading } from '@/components/site/section-heading'
import { ButtonLink } from '@/components/site/button-link'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

export function BlogPreview() {
  const items = sortedPosts.slice(0, 3)

  return (
    <section className="container-x py-28 md:py-40">
      <SectionHeading
        index="05"
        label="Writing"
        title="Notes from the workbench."
        aside={
          <ButtonLink href="/blogs" variant="secondary" size="sm">
            Read the blog
          </ButtonLink>
        }
      />

      <div className="mt-20 grid gap-14 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
        {items.map((post, i) => (
          <Reveal
            key={post.slug}
            delay={i * 0.1}
            className={cn(i === 0 ? 'md:col-span-2 lg:col-span-6' : 'lg:col-span-3', i === 2 && 'lg:mt-24')}
          >
            <Link href={`/blogs/${post.slug}`} className="group flex flex-col gap-6">
              <div
                className={cn(
                  'relative overflow-hidden rounded-3xl border border-border',
                  i === 0 ? 'aspect-[4/3]' : 'aspect-[4/5]',
                )}
              >
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="text-signal">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h3
                className={cn(
                  'font-medium tracking-tight transition-colors group-hover:text-signal',
                  i === 0 ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl',
                )}
              >
                {post.title}
              </h3>
              <p className="leading-relaxed text-muted-foreground">{post.excerpt}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
