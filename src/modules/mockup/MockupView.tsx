import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { loadImageFile, canvasToBlob, downloadBlob } from '@/lib/image'
import { renderMockup, type FrameDef } from './frames'

interface MockupViewProps {
  title: string
  description: string
  frames: FrameDef[]
}

export function MockupView({ title, description, frames }: MockupViewProps) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [frameId, setFrameId] = useState(frames[0].id)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const frame = frames.find((f) => f.id === frameId) ?? frames[0]

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    const loaded = await loadImageFile(files[0])
    setImg(loaded.img)
  }

  useEffect(() => {
    if (!img) { setPreviewUrl(null); return }
    const canvas = renderMockup(img, frame)
    canvas.toBlob((blob) => blob && setPreviewUrl(URL.createObjectURL(blob)), 'image/png')
  }, [img, frame])

  const handleExport = async () => {
    if (!img) return
    const canvas = renderMockup(img, frame)
    const blob = await canvasToBlob(canvas, 'image/png')
    downloadBlob(blob, `${frame.id}-mockup.png`)
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={title}
        description={description}
        actions={img ? <Button onClick={handleExport} icon={<Download className="h-4 w-4" />}>Export PNG</Button> : undefined}
      />

      {!img ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop an image or screenshot to place inside a frame" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_260px]">
          <div className="flex min-h-[420px] items-center justify-center rounded-2xl bg-zinc-100 p-8 dark:bg-zinc-900">
            {previewUrl && <img src={previewUrl} alt="Mockup preview" className="max-h-[420px] max-w-full object-contain" />}
          </div>
          <div className="space-y-4">
            <button onClick={() => setImg(null)} className="text-xs text-accent hover:underline">Choose a different image</button>
            <div className="grid grid-cols-2 gap-2">
              {frames.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFrameId(f.id)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                    frameId === f.id
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-white dark:bg-white dark:text-zinc-900'
                      : 'border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
