import { useEffect, useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Slider } from '@/components/ui/Slider'
import { Switch } from '@/components/ui/Switch'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { canvasToBlob, stripExtension, loadImageFile } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'
import { renderWatermark, type Anchor, type WatermarkSettings } from './applyWatermark'
import { AnchorGrid } from './AnchorGrid'

export default function Watermark() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [kind, setKind] = useState<'text' | 'logo'>('text')
  const [text, setText] = useState('© Your Brand')
  const [color, setColor] = useState('#ffffff')
  const [fontSizePct, setFontSizePct] = useState(6)
  const [rotation, setRotation] = useState(-30)
  const [tile, setTile] = useState(false)
  const [opacity, setOpacity] = useState(0.5)
  const [anchor, setAnchor] = useState<Anchor>('bottom-right')
  const [logo, setLogo] = useState<HTMLImageElement | null>(null)
  const [scalePct, setScalePct] = useState(20)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [exporting, setExporting] = useState(false)

  const settings: WatermarkSettings | null = kind === 'text'
    ? { kind: 'text', text, color, opacity, fontSizePct, rotation, anchor, tile }
    : logo ? { kind: 'logo', logo, scalePct, opacity, anchor } : null

  useEffect(() => {
    if (!active || !settings) { setPreviewUrl(null); return }
    const canvas = renderWatermark(active.img, settings)
    canvas.toBlob((blob) => blob && setPreviewUrl(URL.createObjectURL(blob)), 'image/png')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, kind, text, color, opacity, fontSizePct, rotation, anchor, tile, logo, scalePct])

  const onLogoUpload = async (files: File[]) => {
    if (!files[0]) return
    const loaded = await loadImageFile(files[0])
    setLogo(loaded.img)
  }

  const handleExport = async () => {
    if (!images.length || !settings) return
    setExporting(true)
    const toastId = notify.loading(`Watermarking ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const entries = []
      for (const img of images) {
        const canvas = renderWatermark(img.img, settings)
        const format = img.file.type === 'image/png' ? 'image/png' : 'image/jpeg'
        const blob = await canvasToBlob(canvas, format, 0.92)
        entries.push({ path: `${stripExtension(img.file.name)}-watermarked.${format === 'image/png' ? 'png' : 'jpg'}`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, 'watermarked-images.zip')
      }
      notify.dismiss(toastId)
      notify.success('Export ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while watermarking.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Watermark Tool"
        description="Apply a text or logo watermark across a batch of images."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting || !settings} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to watermark, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
          <div>
            <div className="flex h-[420px] w-full items-center justify-center overflow-hidden rounded-2xl bg-zinc-900">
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
            <div className="flex rounded-lg border border-zinc-200 p-1 dark:border-zinc-800">
              {(['text', 'logo'] as const).map((k) => (
                <button
                  key={k}
                  onClick={() => setKind(k)}
                  className={`flex-1 rounded-md py-1.5 text-xs font-medium transition-colors ${kind === k ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-500'}`}
                >
                  {k === 'text' ? 'Text' : 'Logo'}
                </button>
              ))}
            </div>

            {kind === 'text' ? (
              <>
                <div>
                  <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Text</div>
                  <input value={text} onChange={(e) => setText(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-sm text-zinc-600 dark:text-zinc-400">Color</div>
                  <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
                </div>
                <Slider label="Size" min={2} max={20} step={0.5} value={fontSizePct} onChange={setFontSizePct} formatValue={(v) => `${v}%`} />
                <Switch checked={tile} onChange={setTile} label="Tile across image" />
                {tile && <Slider label="Rotation" min={-90} max={90} value={rotation} onChange={setRotation} formatValue={(v) => `${v}°`} />}
              </>
            ) : (
              <>
                {!logo ? (
                  <Dropzone onFiles={onLogoUpload} multiple={false} label="Upload logo (PNG with transparency)" hint="Click or drop a single image" />
                ) : (
                  <div className="flex items-center gap-3">
                    <img src={logo.src} alt="Logo" className="h-12 w-12 rounded-lg border border-zinc-200 object-contain dark:border-zinc-800" />
                    <Button size="sm" variant="secondary" onClick={() => setLogo(null)}>Change</Button>
                  </div>
                )}
                <Slider label="Size" min={5} max={60} value={scalePct} onChange={setScalePct} formatValue={(v) => `${v}%`} />
              </>
            )}

            <Slider label="Opacity" min={0} max={1} step={0.05} value={opacity} onChange={setOpacity} formatValue={(v) => `${Math.round(v * 100)}%`} />

            {!tile && (
              <div>
                <div className="mb-2 text-sm text-zinc-600 dark:text-zinc-400">Position</div>
                <AnchorGrid value={anchor} onChange={setAnchor} />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
