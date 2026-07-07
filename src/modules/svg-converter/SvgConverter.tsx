import { useEffect, useState } from 'react'
import ImageTracer from 'imagetracerjs'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { Switch } from '@/components/ui/Switch'
import { makeCanvas, downloadBlob, type LoadedImage } from '@/lib/image'
import { notify } from '@/lib/toast'

const MAX_DIM = 640

export default function SvgConverter() {
  const [source, setSource] = useState<LoadedImage | null>(null)
  const [colors, setColors] = useState(8)
  const [smoothing, setSmoothing] = useState(true)
  const [svg, setSvg] = useState<string | null>(null)
  const [tracing, setTracing] = useState(false)

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    const { loadImageFile } = await import('@/lib/image')
    setSource(await loadImageFile(files[0]))
  }

  useEffect(() => {
    if (!source) { setSvg(null); return }
    setTracing(true)
    const scale = Math.min(1, MAX_DIM / Math.max(source.width, source.height))
    const w = Math.max(1, Math.round(source.width * scale))
    const h = Math.max(1, Math.round(source.height * scale))
    const { ctx } = makeCanvas(w, h)
    ctx.drawImage(source.img, 0, 0, w, h)
    const imageData = ctx.getImageData(0, 0, w, h)
    const id = requestAnimationFrame(() => {
      try {
        const result = ImageTracer.imagedataToSVG(imageData, {
          numberofcolors: colors,
          ltres: smoothing ? 1 : 0.2,
          qtres: smoothing ? 1 : 0.2,
          pathomit: 8,
          scale: 1,
        })
        setSvg(result)
      } catch {
        notify.error('Could not trace that image.')
      } finally {
        setTracing(false)
      }
    })
    return () => cancelAnimationFrame(id)
  }, [source, colors, smoothing])

  const handleExport = () => {
    if (!svg) return
    downloadBlob(new Blob([svg], { type: 'image/svg+xml' }), 'vectorized.svg')
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="SVG Converter"
        description="Trace a raster logo into a clean, scalable SVG — entirely in your browser."
        actions={svg ? <Button onClick={handleExport} icon={<Download className="h-4 w-4" />}>Export SVG</Button> : undefined}
      />

      {!source ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop a logo or flat illustration, or click to browse" hint="Works best on simple, flat-color images" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr_280px]">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">Original</p>
            <div className="flex h-64 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-900">
              <img src={source.url} alt="Original" className="max-h-full max-w-full object-contain" />
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">Traced {tracing && '· tracing…'}</p>
            <div
              className="flex h-64 items-center justify-center overflow-hidden rounded-2xl bg-white dark:bg-zinc-950 [&_svg]:max-h-full [&_svg]:max-w-full"
              dangerouslySetInnerHTML={{ __html: svg ?? '' }}
            />
          </div>
          <div className="space-y-5">
            <button onClick={() => setSource(null)} className="text-xs text-accent hover:underline">Choose a different image</button>
            <Slider label="Colors" min={2} max={24} value={colors} onChange={setColors} />
            <Switch checked={smoothing} onChange={setSmoothing} label="Smooth paths" />
          </div>
        </div>
      )}
    </div>
  )
}
