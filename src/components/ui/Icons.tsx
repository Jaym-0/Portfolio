interface IconProps { className?: string }

export function ArrowUpRight({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function ArrowRight({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

export function PinIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M16 8.3c0 4.4-6 9.2-6 9.2S4 12.7 4 8.3a6 6 0 1 1 12 0Z" stroke="currentColor" strokeWidth="1.4"/><circle cx="10" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/></svg>
}

export function TerminalIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.25" y="3.25" width="15.5" height="13.5" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="m5.5 8 2.2 2-2.2 2M10 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

export function MailIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="m3.5 6 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>
}

export function GithubIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.7a8.3 8.3 0 0 0-2.63 16.17c.42.08.57-.18.57-.4v-1.53c-2.32.5-2.81-.98-2.81-.98-.38-.96-.93-1.22-.93-1.22-.76-.52.06-.51.06-.51.84.06 1.28.86 1.28.86.75 1.28 1.96.91 2.44.7.08-.54.29-.91.53-1.12-1.85-.21-3.8-.93-3.8-4.13 0-.91.33-1.66.86-2.24-.09-.21-.37-1.06.08-2.2 0 0 .7-.22 2.29.85a7.96 7.96 0 0 1 4.17 0c1.59-1.07 2.29-.85 2.29-.85.45 1.14.17 1.99.08 2.2.54.58.86 1.33.86 2.24 0 3.21-1.95 3.92-3.81 4.13.3.26.57.77.57 1.55v2.25c0 .22.15.48.58.4A8.3 8.3 0 0 0 10 1.7Z"/></svg>
}

export function LinkedinIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M4.6 6.7a1.65 1.65 0 1 0 0-3.3 1.65 1.65 0 0 0 0 3.3ZM3.15 8h2.9v8.8h-2.9V8Zm4.7 0h2.78v1.2h.04a3.05 3.05 0 0 1 2.75-1.5c2.94 0 3.48 1.94 3.48 4.46v4.64h-2.9v-4.11c0-.98-.02-2.25-1.37-2.25-1.37 0-1.58 1.07-1.58 2.18v4.18h-2.9V8Z"/></svg>
}

export function DocumentIcon({ className = '' }: IconProps) {
  return <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 2.75h6.2l3.8 3.8v10.7H5V2.75Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M11 2.9v4h4M7.5 10h5M7.5 12.75h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
}
