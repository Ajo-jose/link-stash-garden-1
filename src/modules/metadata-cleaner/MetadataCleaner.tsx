import { useEffect, useState } from 'react'
import { load as loadExif } from 'exifreader'
import { Download, ShieldCheck, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { makeCanvas, canvasToBlob, stripExtension } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const INTERESTING_TAGS = ['Make', 'Model', 'DateTimeOriginal', 'GPSLatitude', 'GPSLongitude', 'Software', 'LensModel', 'ISOSpeedRatings']

export default function MetadataCleaner() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [tags, setTags] = useState<{ name: string; value: string }[]>([])
  const [loadingTags, setLoadingTags] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    if (!active) { setTags([]); return }
    setLoadingTags(true)
    loadExif(active.file)
      .then((result) => {
        const found = INTERESTING_TAGS
          .filter((name) => result[name])
          .map((name) => ({ name, value: String(result[name].description ?? result[name].value) }))
        setTags(found)
      })
      .catch(() => setTags([]))
      .finally(() => setLoadingTags(false))
  }, [active])

  const strip = (img: HTMLImageElement, w: number, h: number) => {
    const { canvas, ctx } = makeCanvas(w, h)
    ctx.drawImage(img, 0, 0, w, h)
    return canvas
  }

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading(`Cleaning ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const entries = []
      for (const img of images) {
        const canvas = strip(img.img, img.width, img.height)
        const format = img.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
        const blob = await canvasToBlob(canvas, format, 0.95)
        entries.push({ path: `${stripExtension(img.file.name)}-clean.${format === 'image/png' ? 'png' : 'jpg'}`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'metadata-cleaned.zip')
      }
      notify.dismiss(toastId)
      notify.success('Cleaned images ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while cleaning metadata.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Metadata Cleaner"
        description="See hidden EXIF data — GPS, camera model, timestamps — and strip it before you share an image."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Cleaning…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to inspect and clean, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            {active && <img src={active.url} alt={active.file.name} className="max-h-[420px] w-full rounded-2xl object-contain bg-zinc-100 dark:bg-zinc-900" />}
            <div className="mt-3 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                <Plus className="h-5 w-5" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>
          </div>

          <Card className="p-4">
            <h3 className="mb-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100">Found in this image</h3>
            {loadingTags ? (
              <p className="text-xs text-zinc-400">Scanning…</p>
            ) : tags.length ? (
              <ul className="space-y-2">
                {tags.map((t) => (
                  <li key={t.name} className="flex items-start justify-between gap-3 text-xs">
                    <span className="text-zinc-500 dark:text-zinc-400">{t.name}</span>
                    <span className="text-right font-medium text-zinc-800 dark:text-zinc-100">{t.value}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex items-center gap-2 text-xs text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-4 w-4" /> No sensitive metadata detected.
              </div>
            )}
            <p className="mt-4 text-[11px] leading-relaxed text-zinc-400">
              Exporting re-encodes every image from scratch, which removes all EXIF, GPS and other embedded metadata — not just the fields listed above.
            </p>
          </Card>
        </div>
      )}
    </div>
  )
}
