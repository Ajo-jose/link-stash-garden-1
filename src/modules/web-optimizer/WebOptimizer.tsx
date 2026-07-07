import { useEffect, useState } from 'react'
import { Copy, Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { makeCanvas, canvasToBlob, stripExtension, FORMAT_EXT, supportsAvifEncode, type OutputFormat } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const WIDTHS = [320, 640, 960, 1280, 1920]

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

function scoreFor(bytesPerPixel: number): { label: string; color: string } {
  if (bytesPerPixel < 0.15) return { label: 'Good', color: 'text-emerald-600 dark:text-emerald-400' }
  if (bytesPerPixel < 0.35) return { label: 'Fair', color: 'text-amber-600 dark:text-amber-400' }
  return { label: 'Poor', color: 'text-red-500' }
}

interface Variant { width: number; blob: Blob }

export default function WebOptimizer() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [format, setFormat] = useState<OutputFormat>('image/webp')
  const [avifOk, setAvifOk] = useState(false)
  const [variants, setVariants] = useState<Variant[]>([])
  const [exporting, setExporting] = useState(false)

  useEffect(() => { supportsAvifEncode().then(setAvifOk) }, [])

  const generate = async (img: HTMLImageElement, naturalWidth: number, naturalHeight: number) => {
    const widths = WIDTHS.filter((w) => w <= naturalWidth)
    if (!widths.length || widths[widths.length - 1] !== naturalWidth) widths.push(naturalWidth)
    const out: Variant[] = []
    for (const w of widths) {
      const h = Math.round((w / naturalWidth) * naturalHeight)
      const { canvas, ctx } = makeCanvas(w, h)
      ctx.drawImage(img, 0, 0, w, h)
      const blob = await canvasToBlob(canvas, format, 0.85)
      out.push({ width: w, blob })
    }
    return out
  }

  useEffect(() => {
    if (!active) { setVariants([]); return }
    generate(active.img, active.width, active.height).then(setVariants)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, format])

  const ext = FORMAT_EXT[format]
  const baseName = active ? stripExtension(active.file.name) : 'image'
  const snippet = variants.length
    ? `<img\n  src="${baseName}-${variants[variants.length - 1].width}.${ext}"\n  srcset="${variants.map((v) => `${baseName}-${v.width}.${ext} ${v.width}w`).join(', ')}"\n  sizes="(max-width: 768px) 100vw, 768px"\n  loading="lazy"\n  alt="" />`
    : ''

  const copySnippet = () => {
    navigator.clipboard.writeText(snippet)
    notify.success('Snippet copied.')
  }

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading('Generating responsive sets…')
    try {
      const entries: { path: string; blob: Blob }[] = []
      for (const img of images) {
        const vs = await generate(img.img, img.width, img.height)
        const name = stripExtension(img.file.name)
        vs.forEach((v) => entries.push({ path: `${name}/${name}-${v.width}.${ext}`, blob: v.blob }))
      }
      await downloadAsZip(entries, 'web-optimized.zip')
      notify.dismiss(toastId)
      notify.success('Export ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while exporting.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Web Image Optimizer"
        description="Generate a responsive width set with a ready-to-paste srcset, plus a quick performance score."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : `Export ZIP (${images.length})`}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to optimize, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            {active && <img src={active.url} alt={active.file.name} className="max-h-[320px] w-full rounded-2xl bg-zinc-100 object-contain dark:bg-zinc-900" />}
            <div className="mt-3 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                <Plus className="h-5 w-5" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-sm">
                <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-400 dark:bg-zinc-900">
                  <tr><th className="px-4 py-2 font-medium">Width</th><th className="px-4 py-2 font-medium">Size</th><th className="px-4 py-2 font-medium">Score</th></tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                  {variants.map((v) => {
                    const h = active ? Math.round((v.width / active.width) * active.height) : 0
                    const score = scoreFor(v.blob.size / (v.width * h))
                    return (
                      <tr key={v.width}>
                        <td className="px-4 py-2 text-zinc-700 dark:text-zinc-200">{v.width}px</td>
                        <td className="px-4 py-2 text-zinc-500 dark:text-zinc-400">{formatBytes(v.blob.size)}</td>
                        <td className={`px-4 py-2 font-medium ${score.color}`}>{score.label}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Format</div>
              <Select value={format} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
                <option value="image/webp">WebP</option>
                <option value="image/jpeg">JPEG</option>
                {avifOk && <option value="image/avif">AVIF</option>}
              </Select>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm text-zinc-600 dark:text-zinc-400">
                <span>HTML snippet</span>
                <button onClick={copySnippet} className="flex items-center gap-1 text-xs text-accent hover:underline"><Copy className="h-3 w-3" /> Copy</button>
              </div>
              <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-3 text-[11px] leading-relaxed text-zinc-100">{snippet}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
