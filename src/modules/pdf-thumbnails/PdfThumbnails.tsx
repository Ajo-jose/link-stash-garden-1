import { useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { Download, FileText } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { canvasToBlob, stripExtension } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

interface PageThumb {
  index: number
  url: string
  canvas: HTMLCanvasElement
}

export default function PdfThumbnails() {
  const [fileName, setFileName] = useState<string | null>(null)
  const [pages, setPages] = useState<PageThumb[]>([])
  const [scale, setScale] = useState(2)
  const [loading, setLoading] = useState(false)
  const [exporting, setExporting] = useState(false)

  const renderPdf = async (file: File, renderScale: number) => {
    setLoading(true)
    try {
      const buf = await file.arrayBuffer()
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise
      const rendered: PageThumb[] = []
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i)
        const viewport = page.getViewport({ scale: renderScale })
        const canvas = document.createElement('canvas')
        canvas.width = viewport.width
        canvas.height = viewport.height
        const ctx = canvas.getContext('2d')!
        await page.render({ canvas, canvasContext: ctx, viewport }).promise
        rendered.push({ index: i, url: canvas.toDataURL('image/png'), canvas })
      }
      setPages(rendered)
      setFileName(file.name)
    } catch {
      notify.error('Could not read that PDF.')
    } finally {
      setLoading(false)
    }
  }

  const onFiles = (files: File[]) => {
    if (!files[0]) return
    renderPdf(files[0], scale)
  }

  const handleExport = async () => {
    if (!pages.length) return
    setExporting(true)
    const toastId = notify.loading('Exporting page thumbnails…')
    try {
      const entries = await Promise.all(
        pages.map(async (p) => ({
          path: `${stripExtension(fileName ?? 'document')}-page-${String(p.index).padStart(2, '0')}.png`,
          blob: await canvasToBlob(p.canvas, 'image/png'),
        })),
      )
      await downloadAsZip(entries, `${stripExtension(fileName ?? 'document')}-pages.zip`)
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
        title="PDF Thumbnail Generator"
        description="Render every page of a PDF as a PNG thumbnail, right in your browser."
        actions={
          pages.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Exporting…' : `Export ZIP (${pages.length} pages)`}
            </Button>
          ) : undefined
        }
      />

      {!pages.length ? (
        <Dropzone
          onFiles={onFiles}
          multiple={false}
          accept={{ 'application/pdf': ['.pdf'] }}
          label={loading ? 'Rendering PDF…' : 'Drop a PDF, or click to browse'}
          hint="Every page is rendered locally — nothing is uploaded"
        />
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
              <FileText className="h-4 w-4 text-zinc-400" /> {fileName} · {pages.length} pages
              <button onClick={() => setPages([])} className="ml-2 text-xs text-accent hover:underline">Choose a different file</button>
            </div>
            <div className="w-48">
              <Slider label="Resolution" min={1} max={4} step={0.5} value={scale} onChange={(v) => setScale(v)} formatValue={(v) => `${v}×`} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {pages.map((p) => (
              <Card key={p.index} className="overflow-hidden p-0">
                <img src={p.url} alt={`Page ${p.index}`} className="w-full border-b border-zinc-100 object-contain dark:border-zinc-800" />
                <div className="p-2 text-center text-xs text-zinc-500 dark:text-zinc-400">Page {p.index}</div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
