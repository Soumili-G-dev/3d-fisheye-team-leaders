'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Leader } from '@/lib/leaders'

type Layout = {
  cardWidth: number
  cardHeight: number
  radius: number
  step: number
  visible: number
  perspective: number
}

function getLayout(width: number): Layout {
  if (width < 640) return { cardWidth: 150, cardHeight: 205, radius: 330, step: 30, visible: 2, perspective: 800 }
  if (width < 1024) return { cardWidth: 190, cardHeight: 260, radius: 500, step: 25, visible: 3, perspective: 1100 }
  return { cardWidth: 230, cardHeight: 310, radius: 720, step: 21, visible: 3, perspective: 1400 }
}

const wrapOffset = (value: number, count: number) => {
  let offset = ((value % count) + count) % count
  if (offset >= count / 2) offset -= count
  return offset
}

type Props = {
  leaders: Leader[]
  target: number
  onTargetChange: (target: number) => void
  onOpenActive: () => void
  /** Fired while dragging; `speed` is the smoothed horizontal velocity in px/ms. */
  onDragTick?: (speed: number) => void
}

const SLOW_SPEED = 0.5
const FAST_SPEED = 1.5

const tickSpacing = (speed: number) => (speed < SLOW_SPEED ? 1 : speed < FAST_SPEED ? 0.5 : 0.22)

export function FisheyeCarousel({ leaders, target, onTargetChange, onOpenActive, onDragTick }: Props) {
  const count = leaders.length
  const [layout, setLayout] = useState<Layout>(() => getLayout(1280))
  const [ready, setReady] = useState(false)

  const layoutRef = useRef(layout)
  const positionRef = useRef(target)
  const targetRef = useRef(target)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const regionRef = useRef<HTMLDivElement | null>(null)
  const dragRef = useRef({ active: false, moved: false, startX: 0, startPosition: 0, lastX: 0, lastTime: 0, velocity: 0, travel: 0 })
  const onTargetChangeRef = useRef(onTargetChange)
  const onDragTickRef = useRef(onDragTick)

  useEffect(() => {
    targetRef.current = target
  }, [target])

  useEffect(() => {
    onTargetChangeRef.current = onTargetChange
    onDragTickRef.current = onDragTick
  }, [onTargetChange, onDragTick])

  useEffect(() => {
    const region = regionRef.current
    if (!region) return
    let accumulated = 0
    let lastStep = 0
    let resetTimer: ReturnType<typeof setTimeout> | undefined

    const onWheel = (event: WheelEvent) => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY
      if (delta === 0) return
      event.preventDefault()
      accumulated += event.deltaMode === 1 ? delta * 16 : delta
      clearTimeout(resetTimer)
      resetTimer = setTimeout(() => {
        accumulated = 0
      }, 180)

      const now = performance.now()
      if (Math.abs(accumulated) < 50 || now - lastStep < 160) return
      lastStep = now
      const direction = accumulated > 0 ? 1 : -1
      accumulated = 0
      const next = targetRef.current + direction
      targetRef.current = next
      onTargetChangeRef.current(next)
    }

    region.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      clearTimeout(resetTimer)
      region.removeEventListener('wheel', onWheel)
    }
  }, [])

  useEffect(() => {
    const update = () => {
      const next = getLayout(window.innerWidth)
      layoutRef.current = next
      setLayout(next)
    }
    update()
    setReady(true)
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    let frame = 0
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const render = () => {
      if (!dragRef.current.active) {
        const delta = targetRef.current - positionRef.current
        positionRef.current = Math.abs(delta) < 0.0005 ? targetRef.current : positionRef.current + delta * (reduceMotion ? 0.5 : 0.1)
      }

      const { radius, step, visible } = layoutRef.current
      itemRefs.current.forEach((element, index) => {
        if (!element) return
        const offset = wrapOffset(index - positionRef.current, count)
        const distance = Math.abs(offset)
        const angle = offset * step
        const radians = (angle * Math.PI) / 180
        const x = radius * Math.sin(radians)
        const z = radius * (Math.cos(radians) - 1)
        const focus = Math.max(0, 1 - distance)
        const opacity = Math.min(1, Math.max(0, visible + 0.5 - distance))

        element.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${angle}deg) scale(${1 + 0.16 * focus})`
        element.style.opacity = String(opacity)
        element.style.zIndex = String(100 - Math.round(distance * 10))
        element.style.pointerEvents = opacity < 0.2 ? 'none' : 'auto'
        element.style.setProperty('--focus', focus.toFixed(3))
      })

      frame = requestAnimationFrame(render)
    }

    frame = requestAnimationFrame(render)
    return () => cancelAnimationFrame(frame)
  }, [count])

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    dragRef.current = {
      active: true,
      moved: false,
      startX: event.clientX,
      startPosition: positionRef.current,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
      travel: 0,
    }
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag.active) return
    const dx = event.clientX - drag.startX
    if (!drag.moved && Math.abs(dx) > 6) {
      drag.moved = true
      event.currentTarget.setPointerCapture(event.pointerId)
    }
    if (!drag.moved) return

    const pixelsPerItem = layoutRef.current.cardWidth * 1.1
    positionRef.current = drag.startPosition - dx / pixelsPerItem

    const now = performance.now()
    const elapsed = Math.max(1, now - drag.lastTime)
    const movement = event.clientX - drag.lastX
    // Exponential smoothing keeps the velocity stable against jittery pointer samples.
    drag.velocity = drag.velocity * 0.7 + (movement / elapsed) * 0.3
    drag.lastX = event.clientX
    drag.lastTime = now

    const speed = Math.abs(drag.velocity)
    drag.travel += Math.abs(movement)
    if (drag.travel >= pixelsPerItem * tickSpacing(speed)) {
      drag.travel = 0
      onDragTickRef.current?.(speed)
    }
  }

  const handlePointerUp = () => {
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    if (!drag.moved) return
    // Keep `moved` set long enough to swallow the click that follows a drag.
    setTimeout(() => {
      dragRef.current.moved = false
    }, 0)

    const pixelsPerItem = layoutRef.current.cardWidth * 1.1
    const momentum = (-drag.velocity * 180) / pixelsPerItem
    const settled = Math.round(positionRef.current + Math.max(-2, Math.min(2, momentum)))
    targetRef.current = settled
    onTargetChange(settled)
  }

  const handleCardClick = (index: number) => {
    if (dragRef.current.moved) return
    const offset = Math.round(wrapOffset(index - target, count))
    if (offset === 0) onOpenActive()
    else onTargetChange(target + offset)
  }

  const activeIndex = ((target % count) + count) % count

  return (
    <div className="relative w-full">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Team leaders"
        ref={regionRef}
        className={cn(
          'relative mx-auto flex w-full cursor-grab touch-pan-y items-center justify-center overflow-hidden select-none active:cursor-grabbing',
          'transition-opacity duration-1000',
          ready ? 'opacity-100' : 'opacity-0',
        )}
        style={{ height: layout.cardHeight * 1.65, perspective: `${layout.perspective}px` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="relative size-full [transform-style:preserve-3d]" style={{ transform: `translateY(-${layout.cardHeight * 0.12}px)` }}>
          {leaders.map((leader, index) => {
            const active = index === activeIndex
            return (
              <div
                key={leader.id}
                ref={(element) => {
                  itemRefs.current[index] = element
                }}
                className="leader-card absolute top-1/2 left-1/2 will-change-transform"
                style={{
                  width: layout.cardWidth,
                  height: layout.cardHeight,
                  marginLeft: -layout.cardWidth / 2,
                  marginTop: -layout.cardHeight / 2,
                }}
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(index)}
                  aria-label={active ? `Open full profile of ${leader.name}` : `Show ${leader.name}`}
                  aria-current={active ? 'true' : undefined}
                  draggable={false}
                  className="group relative block size-full overflow-hidden rounded-2xl border border-silver/30 bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Image
                    src={leader.image}
                    alt=""
                    fill
                    draggable={false}
                    sizes="(max-width: 640px) 180px, (max-width: 1024px) 230px, 280px"
                    priority={index < 4}
                    className="leader-portrait object-cover"
                  />
                  <span aria-hidden="true" className="leader-sheen pointer-events-none absolute inset-0" />
                  <span aria-hidden="true" className="leader-ring pointer-events-none absolute inset-0 rounded-2xl" />
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onTargetChange(target - 1)}
        className="nav-arrow left-2 md:left-6"
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
        <span className="sr-only">Previous leader</span>
      </button>
      <button
        type="button"
        onClick={() => onTargetChange(target + 1)}
        className="nav-arrow right-2 md:right-6"
      >
        <ChevronRight className="size-5" aria-hidden="true" />
        <span className="sr-only">Next leader</span>
      </button>
    </div>
  )
}
