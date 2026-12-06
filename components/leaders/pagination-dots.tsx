import { cn } from '@/lib/utils'
import type { Leader } from '@/lib/leaders'

type Props = {
  leaders: Leader[]
  activeIndex: number
  onSelect: (index: number) => void
}

export function PaginationDots({ leaders, activeIndex, onSelect }: Props) {
  return (
    <div role="tablist" aria-label="Choose a leader" className="flex items-center justify-center gap-2">
      {leaders.map((leader, index) => {
        const active = index === activeIndex
        return (
          <button
            key={leader.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={leader.name}
            onClick={() => onSelect(index)}
            className="flex h-6 items-center px-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full"
          >
            <span
              className={cn(
                'block h-1.5 rounded-full transition-all duration-500',
                active ? 'w-8 bg-primary shadow-[0_0_12px_var(--primary)]' : 'w-1.5 bg-silver/40 hover:bg-silver',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
