import { useEffect, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { canvasToBlob, stripExtension } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'
import { extractLogo } from './extractLogo'

const CHECKER = 'linear-gradient(45deg,#e5e7eb 25%,transparent 25%),linear-gradient(-45deg,#e5e7eb 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e5e7eb 75%),linear-gradient(-45deg,transparent 75%,#e5e7eb 75%)'

export default function LogoExtractor() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [threshold, setThreshold] = useState(40)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [exporting, setExporting] = useState(false)

  useEffect(() => {
    if (!active) { setPreviewUrl(null); return }
    const { canvas } = extractLogo(active.img, threshold)
    canvas.toBlob((blob) => blob && setPreviewUrl(URL.createObjectURL(blob)), 'image/png')
  }, [active, threshold])

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading(`Removing backgrounds from ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const entries = []
      for (const img of images) {
        const { canvas } = extractLogo(img.img, threshold)
        const blob = await canvasToBlob(canvas, 'image/png')
        entries.push({ path: `${stripExtension(img.file.name)}-cutout.png`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'logo-cutouts.zip')
      }
      notify.dismiss(toastId)
      notify.success('Export ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Logo Extractor"
        description="Remove a flat background and auto-trim to a transparent PNG. Works best on logos with a solid background."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop a logo or icon, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <div
              className="flex h-[360px] w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800"
              style={{ backgroundImage: CHECKER, backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0' }}
            >
              {previewUrl && <img src={previewUrl} alt="Preview" className="max-h-full max-w-full object-contain" />}
            </div>
            <div className="mt-3 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                <Plus className="h-5 w-5" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>
          </div>

          <div className="space-y-5">
            <Slider label="Background tolerance" min={5} max={140} value={threshold} onChange={setThreshold} />
            <p className="text-xs leading-relaxed text-zinc-400">
              We sample the color in the four corners and cut out anything close to it. Raise the tolerance if edges of the background remain; lower it if part of the logo is disappearing.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
