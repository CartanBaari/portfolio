import type { CSSProperties, HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number
  y?: number
}

export function Reveal({ delay = 0, y = 24, className, style, children, ...props }: RevealProps) {
  return (
    <div
      className={cn('reveal', className)}
      style={{ '--reveal-delay': `${delay}s`, '--reveal-y': `${y}px`, ...style } as CSSProperties}
      {...props}
    >
      {children}
    </div>
  )
}
