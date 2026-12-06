'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Leader } from '@/lib/leaders'
import { SocialLinks } from './social-links'

type Props = {
  leader: Leader | null
  onClose: () => void
}

export function ProfileDialog({ leader, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (leader && !dialog.open) dialog.showModal()
    if (!leader && dialog.open) dialog.close()
  }, [leader])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      aria-labelledby="profile-dialog-title"
      className="m-auto w-[min(92vw,56rem)] overflow-hidden rounded-3xl border border-silver/25 bg-background p-0 text-foreground shadow-[0_0_80px_-20px_var(--primary)] backdrop:bg-background/85 backdrop:backdrop-blur-sm"
    >
      {leader && (
        <div className="flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-300">
          <div className="relative aspect-[3/4] w-full md:w-80 md:shrink-0">
            <Image src={leader.image} alt={`Portrait of ${leader.name}`} fill sizes="(max-width: 768px) 92vw, 320px" className="object-cover" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent md:bg-gradient-to-l" />
          </div>
          <div className="flex flex-col justify-center gap-4 p-8">
            <p className="text-xs font-semibold tracking-[0.35em] text-primary uppercase">{leader.designation}</p>
            <h2 id="profile-dialog-title" className="font-serif text-4xl font-semibold text-balance">
              {leader.name}
            </h2>
            <p className="text-sm tracking-[0.2em] text-silver uppercase">{leader.domain}</p>
            <p className="leading-relaxed text-silver/85 text-pretty">{leader.bio}</p>
            <SocialLinks leader={leader} />
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full border border-silver/30 bg-background/70 text-silver transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="size-4" aria-hidden="true" />
            <span className="sr-only">Close profile</span>
          </button>
        </div>
      )}
    </dialog>
  )
}
