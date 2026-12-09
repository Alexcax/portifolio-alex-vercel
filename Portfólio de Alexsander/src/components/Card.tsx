import type { ReactNode } from 'react'
export function Card({ children }: { children: ReactNode }) {
  return <article className="rounded-2xl border border-violet-400/30 bg-violet-500/5 p-5 text-left">{children}</article>
}
