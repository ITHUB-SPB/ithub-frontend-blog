import type { ReactNode } from 'react'
import './social-link.css'

export type SocialLinkProps = {
    href: string
    label: string
    children: ReactNode
}

export default function SocialLink(props: SocialLinkProps) {
    return (
        <a
            className="social-link"
            href={props.href}
            target="_blank"
            rel="noreferrer"
            aria-label={props.label}
        >
            {props.children}
        </a>
    )
}