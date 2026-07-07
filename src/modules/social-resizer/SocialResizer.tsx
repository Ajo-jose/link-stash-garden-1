import { useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { Card } from '@/components/ui/Card'
import { useImageBatch } from '@/lib/useImageBatch'
import { centerCoverCrop, canvasToBlob, stripExtension } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'
import { SOCIAL_PRESETS } from './presets'

export default function SocialResizer() {
  const { images, addFiles, removeImage, activeId, setActiveId } = useImageBatch()
  const [selected, setSelected] = useState<Set<string>>(new Set(SOCIAL_PRESETS.slice(0, 3).map((p) => p.id)))
  const [exporting, setExporting] = useState(false)

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const platforms = Array.from(new Set(SOCIAL_PRESETS.map((p) => p.platform)))

  const handleExport = async () => {
    if (!images.length || !selected.size) return
    setExporting(true)
    const toastId = notify.loading('Resizing images…')
    try {
      const entries: { path: string; blob: Blob }[] = []
      const presets = SOCIAL_PRESETS.filter((p) => selected.has(p.id))
      for (const img of images) {
        for (const preset of presets) {
          const canvas = centerCoverCrop(img.img, preset.width, preset.height)
          const format = img.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
          const blob = await canvasToBlob(canvas, format, 0.9)
          const ext = format === 'image/png' ? 'png' : 'jpg'
          entries.push({ path: `${preset.platform}/${stripExtension(img.file.name)}-${preset.id}.${ext}`, blob })
        }
      }
      await downloadAsZip(entries, 'social-resizer.zip')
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
        title="Bulk Social Media Resizer"
        description="Batch-resize your images to every platform's exact spec in one export."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting || !selected.size} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : `Export ZIP (${images.length} × ${selected.size})`}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to resize, or click to browse" />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
            <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
              <Plus className="h-5 w-5" />
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform) => (
              <Card key={platform} className="p-4">
                <h3 className="mb-3 text-sm font-semibold text-zinc-800 dark:text-zinc-100">{platform}</h3>
                <div className="space-y-2">
                  {SOCIAL_PRESETS.filter((p) => p.platform === platform).map((p) => (
                    <label key={p.id} className="flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                      <span className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
                        <input type="checkbox" checked={selected.has(p.id)} onChange={() => toggle(p.id)} className="accent-zinc-900 dark:accent-white" />
                        {p.label}
                      </span>
                      <span className="text-xs tabular-nums text-zinc-400">{p.width}×{p.height}</span>
                    </label>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
