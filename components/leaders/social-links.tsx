import type { Leader } from '@/lib/leaders'

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-4">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.4V21h-4v-5.9c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="size-4">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

const linkClass =
  'group flex size-11 items-center justify-center rounded-full border border-silver/30 bg-background text-silver transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-foreground hover:shadow-[0_0_24px_-4px_var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary'

export function SocialLinks({ leader }: { leader: Leader }) {
  return (
    <ul className="flex items-center gap-3">
      {leader.socials.linkedin && (
        <li>
          <a href={leader.socials.linkedin} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <LinkedInIcon />
            <span className="sr-only">{`${leader.name} on LinkedIn`}</span>
          </a>
        </li>
      )}
      {leader.socials.instagram && (
        <li>
          <a href={leader.socials.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <InstagramIcon />
            <span className="sr-only">{`${leader.name} on Instagram`}</span>
          </a>
        </li>
      )}
    </ul>
  )
}
