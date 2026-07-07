import { useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { loadImageFile, centerCoverCrop, canvasToBlob, type LoadedImage } from '@/lib/image'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'
import { buildIco } from './ico'

const SIZES = [16, 32, 48, 96, 180, 192, 512]

function filenameFor(size: number) {
  if (size === 180) return 'apple-touch-icon.png'
  if (size === 192) return 'android-chrome-192x192.png'
  if (size === 512) return 'android-chrome-512x512.png'
  return `favicon-${size}x${size}.png`
}

export default function Favicon() {
  const [source, setSource] = useState<LoadedImage | null>(null)
  const [exporting, setExporting] = useState(false)

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    setSource(await loadImageFile(files[0]))
  }

  const handleExport = async () => {
    if (!source) return
    setExporting(true)
    const toastId = notify.loading('Generating favicon set…')
    try {
      const pngBlobs = await Promise.all(
        SIZES.map(async (size) => ({ size, blob: await canvasToBlob(centerCoverCrop(source.img, size, size), 'image/png') })),
      )
      const ico = await buildIco(pngBlobs.filter((p) => [16, 32, 48].includes(p.size)))

      const manifest = {
        name: 'App',
        short_name: 'App',
        icons: [
          { src: 'android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
        ],
        theme_color: '#ffffff',
        background_color: '#ffffff',
        display: 'standalone',
      }

      const entries = [
        ...pngBlobs.map((p) => ({ path: filenameFor(p.size), blob: p.blob })),
        { path: 'favicon.ico', blob: ico },
        { path: 'site.webmanifest', blob: new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' }) },
      ]
      await downloadAsZip(entries, 'favicon-package.zip')
      notify.dismiss(toastId)
      notify.success('Favicon package ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while generating the favicon.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Favicon Generator"
        description="Generate every favicon size, favicon.ico and a web manifest from one image."
        actions={
          source ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Generating…' : 'Download package'}
            </Button>
          ) : undefined
        }
      />

      {!source ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop a square logo or icon, or click to browse" hint="A high-resolution square PNG works best" />
      ) : (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <img src={source.url} alt="Source" className="h-20 w-20 rounded-xl border border-zinc-200 object-cover dark:border-zinc-800" />
            <div>
              <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">{source.file.name}</p>
              <p className="text-xs text-zinc-400">{source.width}×{source.height}px</p>
              <button onClick={() => setSource(null)} className="mt-1 text-xs text-accent hover:underline">Choose a different image</button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-7">
            {SIZES.map((size) => (
              <Card key={size} className="flex flex-col items-center gap-2 p-3">
                <img
                  src={source.url}
                  alt={`${size}px preview`}
                  style={{ width: Math.min(size, 64), height: Math.min(size, 64) }}
                  className="rounded-md border border-zinc-200 object-cover dark:border-zinc-800"
                />
                <span className="text-[11px] text-zinc-400">{size}×{size}</span>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
