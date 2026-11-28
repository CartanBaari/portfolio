import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { formatDate, getPost, posts, sortedPosts } from '@/lib/posts'
import { site } from '@/lib/site'
import { Breadcrumbs } from '@/components/site/breadcrumbs'
import { Reveal } from '@/components/site/reveal'
import { ArticleBody } from '@/components/blog/article-body'
import { ButtonLink } from '@/components/site/button-link'

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 2)

  return (
    <article>
      <header className="container-x pb-14 pt-12 md:pt-20">
        <Breadcrumbs items={[{ href: '/', label: 'Home' }, { href: '/blogs', label: 'Blog' }, { label: post.title }]} />
        <Reveal className="mx-auto mt-14 max-w-4xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-muted-foreground">
            <span className="text-signal">{post.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingTime} min read</span>
          </div>
          <h1 className="mt-8 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.03em]">
            {post.title}
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">{post.excerpt}</p>
          <p className="mt-8 text-sm text-muted-foreground">By {site.name}</p>
        </Reveal>
      </header>

      <Reveal className="container-x">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border md:aspect-[21/9]">
          <Image src={post.image} alt={post.imageAlt} fill priority sizes="100vw" className="object-cover" />
        </div>
      </Reveal>

      <div className="container-x grid gap-14 py-24 md:py-32 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Tags</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <li key={t} className="rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
                  #{t}
                </li>
              ))}
            </ul>
          </div>
        </aside>
        <div className="lg:col-span-7">
          <ArticleBody blocks={post.content} />
          <div className="mt-20 flex flex-col gap-6 rounded-3xl border border-border bg-surface p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-medium">{site.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{site.role}</p>
            </div>
            <ButtonLink href="/contact" size="sm">
              Work with me
            </ButtonLink>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="container-x py-24 md:py-32">
            <h2 className="eyebrow">Keep reading</h2>
            <div className="mt-12 grid gap-12 md:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} href={`/blogs/${p.slug}`} className="group flex flex-col gap-5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border">
                    <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
                  </div>
                  <span className="text-sm text-signal">{p.category}</span>
                  <h3 className="text-2xl font-medium tracking-tight transition-colors group-hover:text-signal">{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  )
}
