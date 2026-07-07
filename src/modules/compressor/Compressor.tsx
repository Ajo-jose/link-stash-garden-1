import { useEffect, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { Select } from '@/components/ui/Select'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { BeforeAfter } from '@/components/ui/BeforeAfter'
import { useImageBatch } from '@/lib/useImageBatch'
import { makeCanvas, canvasToBlob, findQualityForTargetSize, stripExtension, supportsAvifEncode, type OutputFormat } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const FORMATS: { value: OutputFormat; label: string }[] = [
  { value: 'image/jpeg', label: 'JPEG' },
  { value: 'image/webp', label: 'WebP' },
  { value: 'image/png', label: 'PNG' },
  { value: 'image/avif', label: 'AVIF' },
]

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

export default function Compressor() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [mode, setMode] = useState<'quality' | 'target'>('quality')
  const [quality, setQuality] = useState(75)
  const [targetKb, setTargetKb] = useState(200)
  const [format, setFormat] = useState<OutputFormat>('image/jpeg')
  const [avifOk, setAvifOk] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [previewSize, setPreviewSize] = useState(0)
  const [busy, setBusy] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => { supportsAvifEncode().then(setAvifOk) }, [])

  const compress = async (img: HTMLImageElement, natWidth: number, natHeight: number) => {
    const { canvas } = makeCanvas(natWidth, natHeight)
    canvas.getContext('2d')!.drawImage(img, 0, 0, natWidth, natHeight)
    if (mode === 'quality') {
      return canvasToBlob(canvas, format, quality / 100)
    }
    const { blob } = await findQualityForTargetSize(canvas, format, targetKb * 1024)
    return blob
  }

  useEffect(() => {
    if (!active) { setPreviewUrl(null); return }
    let cancelled = false
    setBusy(true)
    compress(active.img, active.width, active.height).then((blob) => {
      if (cancelled) return
      setPreviewUrl(URL.createObjectURL(blob))
      setPreviewSize(blob.size)
      setBusy(false)
    }).catch(() => setBusy(false))
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, mode, quality, targetKb, format])

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading(`Compressing ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : format === 'image/avif' ? 'avif' : 'jpg'
      const entries = []
      for (const img of images) {
        const blob = await compress(img.img, img.width, img.height)
        entries.push({ path: `${stripExtension(img.file.name)}-compressed.${ext}`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'compressed-images.zip')
      }
      notify.dismiss(toastId)
      notify.success('Export ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while compressing.')
    } finally {
      setExporting(false)
    }
  }

  const reduction = active && previewSize ? Math.round((1 - previewSize / active.file.size) * 100) : 0

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Image Compressor"
        description="Shrink file size by quality or hit an exact target size, with a live before/after."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to compress, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="h-[420px] w-full">
              {active && previewUrl ? <BeforeAfter beforeSrc={active.url} afterSrc={previewUrl} /> : (
                <div className="flex h-full items-center justify-center rounded-2xl bg-zinc-100 text-sm text-zinc-400 dark:bg-zinc-900">Preparing preview…</div>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                <Plus className="h-5 w-5" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>
            {active && (
              <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
                {formatBytes(active.file.size)} → <span className="font-medium text-zinc-800 dark:text-zinc-100">{busy ? '…' : formatBytes(previewSize)}</span>
                {!busy && reduction > 0 && <span className="ml-1.5 rounded-full bg-emerald-100 px-1.5 py-0.5 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">-{reduction}%</span>}
              </p>
            )}
          </div>

          <div className="space-y-5">
            <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
              {(['quality', 'target'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${mode === m ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-500'}`}
                >
                  {m === 'quality' ? 'By quality' : 'By target size'}
                </button>
              ))}
            </div>

            {mode === 'quality' ? (
              <Slider label="Quality" min={1} max={100} value={quality} onChange={setQuality} formatValue={(v) => `${v}%`} />
            ) : (
              <div>
                <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Target size (KB)</div>
                <input
                  type="number"
                  min={1}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Number(e.target.value) || 1)}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            )}

            <div>
              <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Format</div>
              <Select value={format} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
                {FORMATS.filter((f) => f.value !== 'image/avif' || avifOk).map((f) => (
                  <option key={f.value} value={f.value}>{f.label}</option>
                ))}
              </Select>
              {format === 'image/png' && mode === 'target' && (
                <p className="mt-1.5 text-xs text-amber-600 dark:text-amber-400">PNG is lossless — target size is approximate.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
