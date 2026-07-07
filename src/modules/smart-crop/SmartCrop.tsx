import { useMemo, useRef, useState } from 'react'
import Cropper, { type Area } from 'react-easy-crop'
import { RotateCcw, RotateCw, FlipHorizontal2, FlipVertical2, Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { canvasToBlob, stripExtension, type OutputFormat } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'
import { cropAndResize, defaultCenterCrop, type Flip, type PixelCrop } from './cropImage'

const PRESETS: { label: string; ratio: number | null }[] = [
  { label: 'Square 1:1', ratio: 1 },
  { label: 'Portrait 4:5', ratio: 4 / 5 },
  { label: 'Classic 3:2', ratio: 3 / 2 },
  { label: 'Widescreen 16:9', ratio: 16 / 9 },
  { label: 'Story 9:16', ratio: 9 / 16 },
  { label: 'Ultrawide 21:9', ratio: 21 / 9 },
  { label: 'Custom', ratio: null },
]

interface CropState {
  crop: { x: number; y: number }
  zoom: number
  rotation: number
  flip: Flip
  pixelCrop: PixelCrop | null
}

function defaultCropState(): CropState {
  return { crop: { x: 0, y: 0 }, zoom: 1, rotation: 0, flip: { horizontal: false, vertical: false }, pixelCrop: null }
}

export default function SmartCrop() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [presetIdx, setPresetIdx] = useState(0)
  const [outWidth, setOutWidth] = useState(1080)
  const [outHeight, setOutHeight] = useState(1080)
  const [exporting, setExporting] = useState(false)
  const statesRef = useRef<Map<string, CropState>>(new Map())

  const aspect = presetIdx === PRESETS.length - 1 ? outWidth / outHeight : (PRESETS[presetIdx].ratio ?? 1)

  const getState = (id: string) => {
    let s = statesRef.current.get(id)
    if (!s) {
      s = defaultCropState()
      statesRef.current.set(id, s)
    }
    return s
  }

  // Force a re-render when we mutate the per-image crop state map.
  const [, bump] = useState(0)
  const forceUpdate = () => bump((n) => n + 1)

  const activeState = active ? getState(active.id) : null

  const applyPreset = (idx: number) => {
    setPresetIdx(idx)
    const ratio = PRESETS[idx].ratio
    if (ratio) {
      const w = Math.round(outHeight * ratio)
      setOutWidth(w)
    }
    statesRef.current.forEach((s) => { s.pixelCrop = null })
    forceUpdate()
  }

  const setCustomSize = (w: number, h: number) => {
    setOutWidth(w)
    setOutHeight(h)
    if (presetIdx !== PRESETS.length - 1) setPresetIdx(PRESETS.length - 1)
    statesRef.current.forEach((s) => { s.pixelCrop = null })
    forceUpdate()
  }

  const onCropComplete = (_area: Area, areaPixels: Area) => {
    if (!active) return
    const s = getState(active.id)
    s.pixelCrop = areaPixels
    forceUpdate()
  }

  const outputFormatFor = (file: File): OutputFormat => {
    if (file.type === 'image/png' || file.type === 'image/webp' || file.type === 'image/jpeg') return file.type
    return 'image/jpeg'
  }

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading(`Cropping ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const entries = [] as { path: string; blob: Blob }[]
      for (const img of images) {
        const s = getState(img.id)
        const pixelCrop = s.pixelCrop ?? defaultCenterCrop(img.width, img.height, aspect)
        const canvas = cropAndResize(img.img, pixelCrop, s.rotation, s.flip, outWidth, outHeight)
        const format = outputFormatFor(img.file)
        const blob = await canvasToBlob(canvas, format, 0.92)
        const ext = format === 'image/png' ? 'png' : format === 'image/webp' ? 'webp' : 'jpg'
        entries.push({ path: `${stripExtension(img.file.name)}-cropped.${ext}`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'smart-crop.zip')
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

  const ratioLabel = useMemo(() => `${outWidth}×${outHeight}`, [outWidth, outHeight])

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Smart Crop"
        description="Crop images to any preset or custom size. Adjust position, zoom, rotation and flip per image."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to crop, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
          <div>
            <div className="relative h-[420px] w-full overflow-hidden rounded-2xl bg-zinc-900">
              {active && activeState && (
                <Cropper
                  image={active.url}
                  crop={activeState.crop}
                  zoom={activeState.zoom}
                  rotation={activeState.rotation}
                  aspect={aspect}
                  onCropChange={(c) => { activeState.crop = c; forceUpdate() }}
                  onZoomChange={(z) => { activeState.zoom = z; forceUpdate() }}
                  onRotationChange={(r) => { activeState.rotation = r; forceUpdate() }}
                  onCropComplete={onCropComplete}
                />
              )}
            </div>

            <div className="mt-4 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                <Plus className="h-5 w-5" />
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>

            {activeState && (
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Slider label="Zoom" min={1} max={5} step={0.05} value={activeState.zoom} onChange={(z) => { activeState.zoom = z; forceUpdate() }} formatValue={(v) => `${v.toFixed(1)}×`} />
                <Slider label="Rotation" min={-180} max={180} step={1} value={activeState.rotation} onChange={(r) => { activeState.rotation = r; forceUpdate() }} formatValue={(v) => `${v}°`} />
              </div>
            )}

            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon={<RotateCcw className="h-3.5 w-3.5" />} onClick={() => { if (activeState) { activeState.rotation -= 90; forceUpdate() } }}>Rotate left</Button>
              <Button variant="secondary" size="sm" icon={<RotateCw className="h-3.5 w-3.5" />} onClick={() => { if (activeState) { activeState.rotation += 90; forceUpdate() } }}>Rotate right</Button>
              <Button variant="secondary" size="sm" icon={<FlipHorizontal2 className="h-3.5 w-3.5" />} onClick={() => { if (activeState) { activeState.flip.horizontal = !activeState.flip.horizontal; forceUpdate() } }}>Flip H</Button>
              <Button variant="secondary" size="sm" icon={<FlipVertical2 className="h-3.5 w-3.5" />} onClick={() => { if (activeState) { activeState.flip.vertical = !activeState.flip.vertical; forceUpdate() } }}>Flip V</Button>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">Aspect ratio</div>
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => applyPreset(i)}
                    className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      presetIdx === i
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
                        : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">Output size ({ratioLabel})</div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={outWidth}
                  onChange={(e) => setCustomSize(Number(e.target.value) || 1, outHeight)}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
                />
                <span className="text-zinc-400">×</span>
                <input
                  type="number"
                  min={1}
                  value={outHeight}
                  onChange={(e) => setCustomSize(outWidth, Number(e.target.value) || 1)}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
                />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-zinc-400">
              Each image keeps its own position, zoom, rotation and flip. Images you haven't opened yet export with a centered crop.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
