import { cn } from '@/lib/cn'
import type { Anchor } from './applyWatermark'

const GRID: Anchor[] = ['top-left', 'top', 'top-right', 'left', 'center', 'right', 'bottom-left', 'bottom', 'bottom-right']

export function AnchorGrid({ value, onChange }: { value: Anchor; onChange: (a: Anchor) => void }) {
  return (
    <div className="grid w-24 grid-cols-3 gap-1 rounded-lg border border-zinc-200 p-1.5 dark:border-zinc-800">
      {GRID.map((a) => (
        <button
          key={a}
          aria-label={a}
          onClick={() => onChange(a)}
          className={cn('h-6 w-6 rounded-md border', value === a ? 'border-zinc-900 bg-zinc-900 dark:border-white dark:bg-white' : 'border-zinc-200 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800')}
        />
      ))}
    </div>
  )
}
