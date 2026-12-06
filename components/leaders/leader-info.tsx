import type { Leader } from '@/lib/leaders'
import { SocialLinks } from './social-links'

export function LeaderInfo({ leader }: { leader: Leader }) {
  return (
    <section
      aria-live="polite"
      aria-label="Selected leader"
      className="flex min-h-64 flex-col items-center gap-4 px-6 text-center"
    >
      <div key={leader.id} className="flex flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-3 duration-500">
        <h2 className="font-serif text-4xl font-semibold text-foreground text-balance md:text-6xl">{leader.name}</h2>
        <p className="rounded-full border border-primary/70 bg-primary/10 px-5 py-1.5 text-xs font-semibold tracking-[0.35em] text-primary uppercase shadow-[0_0_24px_-8px_var(--primary)] md:text-sm">
          {leader.designation}
        </p>
        <p className="text-sm tracking-[0.2em] text-silver uppercase">{leader.domain}</p>
        <p className="max-w-xl text-sm leading-relaxed text-silver/80 text-pretty md:text-base">{leader.bio}</p>
        <SocialLinks leader={leader} />
      </div>
    </section>
  )
}
