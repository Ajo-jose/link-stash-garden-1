import { useEffect, useState } from 'react'
import { Copy } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Card } from '@/components/ui/Card'
import { loadImageFile } from '@/lib/image'
import { notify } from '@/lib/toast'
import { extractPalette, rgbToHex, rgbToHsl, nearestTailwind, type Swatch } from './extractPalette'

export default function Palette() {
  const [url, setUrl] = useState<string | null>(null)
  const [swatches, setSwatches] = useState<Swatch[]>([])

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    const loaded = await loadImageFile(files[0])
    setUrl(loaded.url)
    setSwatches(extractPalette(loaded.img, 6))
  }

  const copy = (text: string) => {
    navigator.clipboard.writeText(text)
    notify.success(`Copied ${text}`)
  }

  useEffect(() => () => { if (url) URL.revokeObjectURL(url) }, [url])

  return (
    <div className="animate-fade-in">
      <PageHeader title="Color Palette Extractor" description="Pull the dominant colors out of any image as HEX, RGB, HSL and the nearest Tailwind swatch." />

      {!url ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop an image to extract its palette" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.2fr]">
          <img src={url} alt="Source" className="max-h-[420px] w-full rounded-2xl object-cover" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {swatches.map((s, i) => {
              const hex = rgbToHex(s.r, s.g, s.b)
              const hsl = rgbToHsl(s.r, s.g, s.b)
              return (
                <Card key={i} className="overflow-hidden p-0">
                  <div className="h-16 w-full" style={{ background: hex }} />
                  <div className="space-y-1.5 p-3 text-xs">
                    {[
                      hex,
                      `rgb(${s.r}, ${s.g}, ${s.b})`,
                      `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
                      nearestTailwind(s.r, s.g, s.b),
                    ].map((val) => (
                      <button
                        key={val}
                        onClick={() => copy(val)}
                        className="flex w-full items-center justify-between rounded-md px-1.5 py-1 font-mono text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                      >
                        {val}
                        <Copy className="h-3 w-3 text-zinc-300" />
                      </button>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
