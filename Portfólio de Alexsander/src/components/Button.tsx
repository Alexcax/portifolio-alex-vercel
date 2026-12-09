import type { ButtonHTMLAttributes } from 'react'
export function Button({ className = '', ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" {...props} className={'rounded-xl border border-violet-400/40 px-4 py-2 transition hover:bg-violet-500/20 focus-visible:outline-2 ' + className} />
}
