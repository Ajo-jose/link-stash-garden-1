import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { useImageBatch } from '@/lib/useImageBatch'
import { makeCanvas, canvasToBlob, stripExtension, supportsAvifEncode, FORMAT_EXT, type OutputFormat } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const FORMATS: { value: OutputFormat; label: string }[] = [
  { value: 'image/png', label: 'PNG' },
  { value: 'image/jpeg', label: 'JPEG' },
  { value: 'image/webp', label: 'WebP' },
  { value: 'image/avif', label: 'AVIF' },
]

export default function Converter() {
  const { images, addFiles, removeImage } = useImageBatch()
  const [format, setFormat] = useState<OutputFormat>('image/webp')
  const [avifOk, setAvifOk] = useState(false)
  const [exporting, setExporting] = useState(false)

  useEffect(() => { supportsAvifEncode().then(setAvifOk) }, [])

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading(`Converting ${images.length} image${images.length > 1 ? 's' : ''}…`)
    try {
      const ext = FORMAT_EXT[format]
      const entries = []
      for (const img of images) {
        const { canvas, ctx } = makeCanvas(img.width, img.height)
        ctx.drawImage(img.img, 0, 0)
        const blob = await canvasToBlob(canvas, format, 0.92)
        entries.push({ path: `${stripExtension(img.file.name)}.${ext}`, blob })
      }
      if (entries.length === 1) {
        const { downloadBlob } = await import('@/lib/image')
        downloadBlob(entries[0].blob, entries[0].path)
      } else {
        await downloadAsZip(entries, `converted-${ext}.zip`)
      }
      notify.dismiss(toastId)
      notify.success('Export ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while converting.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Image Converter"
        description="Convert a batch of images to PNG, JPEG, WebP or AVIF."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : images.length > 1 ? `Export ZIP (${images.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to convert, or click to browse" />
      ) : (
        <div className="space-y-5">
          <div className="max-w-xs">
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Convert to</div>
            <Select value={format} onChange={(e) => setFormat(e.target.value as OutputFormat)}>
              {FORMATS.filter((f) => f.value !== 'image/avif' || avifOk).map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {images.map((img) => (
              <Card key={img.id} className="group relative overflow-hidden p-0">
                <img src={img.url} alt={img.file.name} className="aspect-square w-full object-cover" />
                <button
                  onClick={() => removeImage(img.id)}
                  className="absolute right-1.5 top-1.5 hidden rounded-full bg-black/60 px-1.5 py-0.5 text-[10px] text-white group-hover:block"
                >
                  Remove
                </button>
                <div className="truncate p-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">{img.file.name}</div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
