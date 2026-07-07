import { X } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { LoadedImage } from '@/lib/image'

interface ImageStripProps {
  images: LoadedImage[]
  activeId?: string
  onSelect?: (id: string) => void
  onRemove?: (id: string) => void
}

export function ImageStrip({ images, activeId, onSelect, onRemove }: ImageStripProps) {
  if (!images.length) return null
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {images.map((img) => (
        <div
          key={img.id}
          onClick={() => onSelect?.(img.id)}
          className={cn(
            'group relative h-16 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 bg-zinc-100 dark:bg-zinc-800',
            activeId === img.id ? 'border-accent' : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-700',
          )}
        >
          <img src={img.url} alt={img.file.name} className="h-full w-full object-cover" />
          {onRemove && (
            <button
              onClick={(e) => { e.stopPropagation(); onRemove(img.id) }}
              className="absolute right-0.5 top-0.5 hidden h-4 w-4 items-center justify-center rounded-full bg-black/70 text-white group-hover:flex"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          )}
        </div>
      ))}
    </div>
  )
}
