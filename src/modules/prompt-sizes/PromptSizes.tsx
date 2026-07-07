import { useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { centerCoverCrop, canvasToBlob, stripExtension } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const RATIOS = [
  { id: '1-1', label: '1:1', w: 1, h: 1 },
  { id: '4-5', label: '4:5', w: 4, h: 5 },
  { id: '3-2', label: '3:2', w: 3, h: 2 },
  { id: '16-9', label: '16:9', w: 16, h: 9 },
  { id: '9-16', label: '9:16', w: 9, h: 16 },
  { id: '21-9', label: '21:9', w: 21, h: 9 },
]

function dimsFor(ratio: { w: number; h: number }, longEdge: number) {
  if (ratio.w >= ratio.h) return { width: longEdge, height: Math.round((longEdge * ratio.h) / ratio.w) }
  return { width: Math.round((longEdge * ratio.w) / ratio.h), height: longEdge }
}

export default function PromptSizes() {
  const { images, addFiles, removeImage, activeId, setActiveId } = useImageBatch()
  const [selected, setSelected] = useState<Set<string>>(new Set(RATIOS.map((r) => r.id)))
  const [longEdge, setLongEdge] = useState(1024)
  const [exporting, setExporting] = useState(false)

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const handleExport = async () => {
    if (!images.length || !selected.size) return
    setExporting(true)
    const toastId = notify.loading('Generating variants…')
    try {
      const entries: { path: string; blob: Blob }[] = []
      const ratios = RATIOS.filter((r) => selected.has(r.id))
      for (const img of images) {
        for (const ratio of ratios) {
          const { width, height } = dimsFor(ratio, longEdge)
          const canvas = centerCoverCrop(img.img, width, height)
          const format = img.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
          const blob = await canvasToBlob(canvas, format, 0.9)
          const ext = format === 'image/png' ? 'png' : 'jpg'
          entries.push({ path: `${stripExtension(img.file.name)}-${ratio.id}.${ext}`, blob })
        }
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'prompt-sizes.zip')
      }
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
        title="Prompt Size Generator"
        description="Generate every common aspect ratio from one image — ready to drop into any AI prompt or brief."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting || !selected.size} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : `Export ZIP (${images.length} × ${selected.size})`}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images, or click to browse" />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-2 overflow-x-auto">
            <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
            <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
              <Plus className="h-5 w-5" />
              <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
            </label>
          </div>

          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">Long edge (px)</div>
            <input
              type="number"
              min={64}
              value={longEdge}
              onChange={(e) => setLongEdge(Number(e.target.value) || 64)}
              className="h-9 w-32 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {RATIOS.map((r) => {
              const { width, height } = dimsFor(r, longEdge)
              const on = selected.has(r.id)
              return (
                <button
                  key={r.id}
                  onClick={() => toggle(r.id)}
                  className={`flex flex-col items-center gap-2 rounded-xl border p-3 transition-colors ${
                    on ? 'border-zinc-900 bg-zinc-50 dark:border-white dark:bg-zinc-900' : 'border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  <div
                    className={`flex items-center justify-center rounded-md border ${on ? 'border-zinc-900 dark:border-white' : 'border-zinc-300 dark:border-zinc-700'}`}
                    style={{ width: 44, height: Math.max(12, (44 * height) / width), maxHeight: 44 }}
                  />
                  <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">{r.label}</span>
                  <span className="text-[10px] tabular-nums text-zinc-400">{width}×{height}</span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
