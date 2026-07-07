import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Switch } from '@/components/ui/Switch'
import { loadImageFile, canvasToBlob, downloadBlob } from '@/lib/image'
import { renderOg } from './renderOg'

export default function OgGenerator() {
  const [title, setTitle] = useState('Ship your next idea faster')
  const [subtitle, setSubtitle] = useState('A browser-based toolkit for creative teams.')
  const [gradient, setGradient] = useState(true)
  const [color1, setColor1] = useState('#111827')
  const [color2, setColor2] = useState('#4338ca')
  const [textColor, setTextColor] = useState('#ffffff')
  const [align, setAlign] = useState<'left' | 'center'>('left')
  const [logo, setLogo] = useState<HTMLImageElement | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    const canvas = renderOg({ title, subtitle, color1, color2, gradient, textColor, logo, align })
    canvas.toBlob((blob) => blob && setPreviewUrl(URL.createObjectURL(blob)), 'image/png')
  }, [title, subtitle, color1, color2, gradient, textColor, logo, align])

  const onLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const loaded = await loadImageFile(file)
    setLogo(loaded.img)
  }

  const handleExport = async () => {
    const canvas = renderOg({ title, subtitle, color1, color2, gradient, textColor, logo, align })
    const blob = await canvasToBlob(canvas, 'image/png')
    downloadBlob(blob, 'og-image.png')
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Open Graph Generator"
        description="Compose a 1200×630 social share image from a title, subtitle, logo and brand colors."
        actions={<Button onClick={handleExport} icon={<Download className="h-4 w-4" />}>Export PNG</Button>}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="flex items-center justify-center rounded-2xl bg-zinc-100 p-4 dark:bg-zinc-900">
          {previewUrl && <img src={previewUrl} alt="OG preview" className="w-full max-w-2xl rounded-lg object-contain shadow-lg" />}
        </div>

        <div className="space-y-5">
          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Title</div>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
          </div>
          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Subtitle</div>
            <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
          </div>

          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Logo (optional)</div>
            <input type="file" accept="image/*" onChange={onLogo} className="text-xs" />
          </div>

          <Switch checked={gradient} onChange={setGradient} label="Gradient background" />

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">{gradient ? 'From' : 'Background'}</span>
              <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            </div>
            {gradient && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-zinc-600 dark:text-zinc-400">To</span>
                <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
              </div>
            )}
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">Text</span>
              <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            </div>
          </div>

          <div>
            <div className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Alignment</div>
            <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
              {(['left', 'center'] as const).map((a) => (
                <button
                  key={a}
                  onClick={() => setAlign(a)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${align === a ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-500'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
