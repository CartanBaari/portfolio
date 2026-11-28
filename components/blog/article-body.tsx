import type { PostBlock } from '@/lib/posts'

export function ArticleBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="flex flex-col gap-7 text-lg leading-[1.8] text-foreground/85">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} className="mt-8 font-display text-3xl font-medium tracking-tight text-foreground">
                {b.text}
              </h2>
            )
          case 'quote':
            return (
              <blockquote key={i} className="my-4 border-l-2 border-lime pl-6 font-display text-2xl leading-snug text-foreground">
                {b.text}
              </blockquote>
            )
          case 'list':
            return (
              <ul key={i} className="flex flex-col gap-3 pl-1">
                {b.items.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span className="mt-3 size-1.5 shrink-0 rounded-full bg-lime" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            )
          case 'code':
            return (
              <figure key={i} className="overflow-hidden rounded-2xl border border-border bg-surface">
                <figcaption className="border-b border-border px-5 py-3 text-xs text-muted-foreground">{b.lang}</figcaption>
                <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
                  <code className="font-mono">{b.code}</code>
                </pre>
              </figure>
            )
          default:
            return <p key={i}>{b.text}</p>
        }
      })}
    </div>
  )
}
