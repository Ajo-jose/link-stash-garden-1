import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { loadImageFile, canvasToBlob, downloadBlob, type LoadedImage } from '@/lib/image'
import { renderBeautified, type BackgroundStyle, type ChromeStyle } from './renderBeautified'

const PRESET_COLORS = ['#6366f1', '#0ea5e9', '#f97316', '#ec4899', '#18181b', '#f4f4f5']

export default function ScreenshotBeautifier() {
  const [source, setSource] = useState<LoadedImage | null>(null)
  const [padding, setPadding] = useState(64)
  const [radius, setRadius] = useState(16)
  const [shadow, setShadow] = useState(40)
  const [background, setBackground] = useState<BackgroundStyle>('gradient')
  const [color1, setColor1] = useState('#6366f1')
  const [color2, setColor2] = useState('#ec4899')
  const [angle, setAngle] = useState(135)
  const [chrome, setChrome] = useState<ChromeStyle>('mac')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    setSource(await loadImageFile(files[0]))
  }

  useEffect(() => {
    if (!source) { setPreviewUrl(null); return }
    const canvas = renderBeautified(source.img, { padding, radius, shadow, background, color1, color2, gradientAngle: angle, chrome })
    canvas.toBlob((blob) => blob && setPreviewUrl(URL.createObjectURL(blob)), 'image/png')
  }, [source, padding, radius, shadow, background, color1, color2, angle, chrome])

  const handleExport = async () => {
    if (!source) return
    const canvas = renderBeautified(source.img, { padding, radius, shadow, background, color1, color2, gradientAngle: angle, chrome })
    const blob = await canvasToBlob(canvas, 'image/png')
    downloadBlob(blob, 'beautified-screenshot.png')
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Screenshot Beautifier"
        description="Wrap a screenshot in rounded corners, a soft shadow, a background and optional browser chrome."
        actions={source ? <Button onClick={handleExport} icon={<Download className="h-4 w-4" />}>Export PNG</Button> : undefined}
      />

      {!source ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop a screenshot, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <div className="flex items-center justify-center rounded-2xl bg-zinc-100 p-6 dark:bg-zinc-900">
            {previewUrl && <img src={previewUrl} alt="Preview" className="max-h-[460px] max-w-full rounded-lg object-contain" />}
          </div>

          <div className="space-y-5">
            <button onClick={() => setSource(null)} className="text-xs text-accent hover:underline">Choose a different image</button>

            <div>
              <div className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Browser chrome</div>
              <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
                {(['none', 'mac', 'browser'] as const).map((c) => (
                  <button
                    key={c}
                    onClick={() => setChrome(c)}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${chrome === c ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-500'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <Slider label="Padding" min={0} max={160} value={padding} onChange={setPadding} formatValue={(v) => `${v}px`} />
            <Slider label="Corner radius" min={0} max={48} value={radius} onChange={setRadius} formatValue={(v) => `${v}px`} />
            <Slider label="Shadow" min={0} max={100} value={shadow} onChange={setShadow} formatValue={(v) => `${v}%`} />

            <div>
              <div className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Background</div>
              <div className="mb-3 flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
                {(['solid', 'gradient'] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBackground(b)}
                    className={`flex-1 rounded-md py-1.5 text-xs font-medium capitalize transition-colors ${background === b ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-500'}`}
                  >
                    {b}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PRESET_COLORS.map((c) => (
                  <button key={c} onClick={() => setColor1(c)} style={{ background: c }} className="h-6 w-6 rounded-full border border-black/10" />
                ))}
                <input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-7 w-10 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
                {background === 'gradient' && (
                  <input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-7 w-10 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
                )}
              </div>
              {background === 'gradient' && (
                <div className="mt-3">
                  <Slider label="Angle" min={0} max={360} value={angle} onChange={setAngle} formatValue={(v) => `${v}°`} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
