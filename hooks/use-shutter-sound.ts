'use client'

import { useCallback, useRef, useState } from 'react'

const POOL_SIZE = 4

type PlayOptions = {
  /** Minimum milliseconds since the previous click; calls inside this window are dropped. */
  minInterval?: number
  /** Volume multiplier (0-1) applied on top of the base volume. */
  intensity?: number
  /** Playback rate; slightly faster rates make rapid sequences sound snappier. */
  rate?: number
}

export function useShutterSound(src: string, volume = 0.35) {
  const [enabled, setEnabled] = useState(true)
  const poolRef = useRef<HTMLAudioElement[]>([])
  const cursorRef = useRef(0)
  const lastPlayRef = useRef(0)
  const enabledRef = useRef(enabled)
  enabledRef.current = enabled

  const play = useCallback(
    ({ minInterval = 60, intensity = 1, rate = 1 }: PlayOptions = {}) => {
      if (!enabledRef.current) return
      const now = performance.now()
      if (now - lastPlayRef.current < minInterval) return
      lastPlayRef.current = now

      if (poolRef.current.length === 0) {
        poolRef.current = Array.from({ length: POOL_SIZE }, () => {
          const audio = new Audio(src)
          audio.preload = 'auto'
          return audio
        })
      }

      // A small round-robin pool lets clicks overlap briefly without stacking unbounded voices.
      const audio = poolRef.current[cursorRef.current]
      cursorRef.current = (cursorRef.current + 1) % POOL_SIZE
      audio.volume = Math.min(1, Math.max(0, volume * intensity))
      audio.playbackRate = rate
      audio.currentTime = 0
      // Browsers reject playback before a user gesture; failing silently is intended.
      audio.play().catch(() => {})
    },
    [src, volume],
  )

  const toggle = useCallback(() => setEnabled((value) => !value), [])

  return { enabled, toggle, play }
}
