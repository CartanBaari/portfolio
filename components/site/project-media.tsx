import Image from 'next/image'
import { cn } from '@/lib/utils'

type ProjectMediaProps = {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}

export function ProjectMedia({ src, alt, className, sizes = '(min-width: 1024px) 60vw, 100vw', priority }: ProjectMediaProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-3xl border border-border bg-surface', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-[center_28%] transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-violet/0 transition-colors duration-700 group-hover:bg-violet/10" />
    </div>
  )
}
