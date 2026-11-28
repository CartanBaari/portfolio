import type { CSSProperties } from 'react'

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <div className="reveal" style={{ '--reveal-y': '12px' } as CSSProperties}>
      {children}
    </div>
  )
}
