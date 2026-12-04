export default function IconLink({ label, href, children }: { label: string; href: string; children: ReactNode }) {
  return <a className="icon-link" href={href} aria-label={label} target="_blank" rel="noreferrer">{children}</a>
}
import type { ReactNode } from 'react'

