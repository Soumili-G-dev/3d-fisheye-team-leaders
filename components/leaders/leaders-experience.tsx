'use client'

import { useCallback, useEffect, useState } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import type { Leader } from '@/lib/leaders'
import { useShutterSound } from '@/hooks/use-shutter-sound'
import { FisheyeCarousel } from './fisheye-carousel'
import { HeroHeading } from './hero-heading'
import { LeaderInfo } from './leader-info'
import { PaginationDots } from './pagination-dots'
import { ProfileDialog } from './profile-dialog'

const mod = (value: number, count: number) => ((value % count) + count) % count

export function LeadersExperience({ leaders }: { leaders: Leader[] }) {
  const count = leaders.length
  const [target, setTarget] = useState(0)
  const [profileOpen, setProfileOpen] = useState(false)
  const sound = useShutterSound('/sounds/shutter.wav')
  const activeIndex = mod(target, count)

  const changeTarget = useCallback(
    (next: number) => {
      if (mod(next, count) !== mod(target, count)) sound.play()
      setTarget(next)
    },
    [count, target, sound],
  )

  const { play } = sound
  const playDragShutter = useCallback(
    (speed: number) => {
      if (speed < 0.5) play({ minInterval: 260, intensity: 0.6 })
      else if (speed < 1.5) play({ minInterval: 120, intensity: 0.8, rate: 1.05 })
      else play({ minInterval: 55, intensity: 1, rate: 1.15 })
    },
    [play],
  )

  const selectIndex = (index: number) => {
    let delta = mod(index - activeIndex, count)
    if (delta > count / 2) delta -= count
    changeTarget(target + delta)
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (profileOpen) return
      const element = event.target as HTMLElement | null
      if (element && ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName)) return
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        changeTarget(target + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        changeTarget(target - 1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [changeTarget, target, profileOpen])

  return (
    <main className="stage-lighting relative flex min-h-dvh flex-col items-center overflow-hidden py-10 md:py-14">
      <button
        type="button"
        onClick={sound.toggle}
        aria-pressed={sound.enabled}
        className="absolute top-4 right-4 z-20 flex items-center gap-2 rounded-full border border-silver/30 bg-background/70 px-4 py-2 text-xs tracking-[0.2em] text-silver uppercase backdrop-blur transition-colors hover:border-primary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:top-6 md:right-6"
      >
        {sound.enabled ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
        <span>{sound.enabled ? 'Sound on' : 'Sound off'}</span>
      </button>

      <HeroHeading />

      <div className="stage-frame relative mt-8 w-full max-w-7xl md:mt-10">
        <FisheyeCarousel
          leaders={leaders}
          target={target}
          onTargetChange={changeTarget}
          onOpenActive={() => setProfileOpen(true)}
          onDragTick={playDragShutter}
        />
      </div>

      <div className="mt-2 flex w-full flex-col items-center gap-6">
        <PaginationDots leaders={leaders} activeIndex={activeIndex} onSelect={selectIndex} />
        <LeaderInfo leader={leaders[activeIndex]} />
        <p className="text-xs tracking-[0.25em] text-silver/50 uppercase">
          Drag, swipe, scroll or use arrow keys &middot; Click the centre portrait
        </p>
      </div>

      <ProfileDialog leader={profileOpen ? leaders[activeIndex] : null} onClose={() => setProfileOpen(false)} />
    </main>
  )
}
