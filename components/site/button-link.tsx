import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const buttonStyles = cva(
  'group inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-lime text-ink hover:brightness-105 active:scale-[0.98]',
        secondary: 'border border-border text-foreground hover:border-violet-soft hover:bg-violet/10 active:scale-[0.98]',
        ghost: 'text-foreground hover:text-signal',
      },
      size: {
        md: 'h-12 px-6 text-[15px]',
        sm: 'h-10 px-5 text-sm',
        lg: 'h-14 px-8 text-base',
        inline: 'h-auto p-0 text-[15px]',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type ButtonLinkProps = VariantProps<typeof buttonStyles> & {
  href: string
  children: React.ReactNode
  className?: string
  arrow?: boolean
  external?: boolean
}

export function ButtonLink({ href, children, variant, size, className, arrow = true, external }: ButtonLinkProps) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </>
  )
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(buttonStyles({ variant, size }), className)}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cn(buttonStyles({ variant, size }), className)}>
      {content}
    </Link>
  )
}
