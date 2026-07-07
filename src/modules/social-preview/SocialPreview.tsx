import { useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { loadImageFile } from '@/lib/image'
import { PlatformCard } from './PlatformCard'

const PLATFORMS = [
  { id: 'instagram', label: 'Instagram' },
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'facebook', label: 'Facebook' },
  { id: 'x', label: 'X' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'pinterest', label: 'Pinterest' },
] as const

export default function SocialPreview() {
  const [url, setUrl] = useState<string | null>(null)
  const [name, setName] = useState('Your Brand')
  const [caption, setCaption] = useState('Excited to share what we\'ve been building ✨')

  const onFiles = async (files: File[]) => {
    if (!files[0]) return
    const loaded = await loadImageFile(files[0])
    setUrl(loaded.url)
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="Social Preview" description="See how one image will look in-feed across every major platform, before you post it." />

      {!url ? (
        <Dropzone onFiles={onFiles} multiple={false} label="Drop an image to preview, or click to browse" />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-3">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Display name" className="h-9 w-48 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
            <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Caption" className="h-9 flex-1 min-w-[220px] rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
            <button onClick={() => setUrl(null)} className="text-xs text-accent hover:underline">Choose a different image</button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PLATFORMS.map((p) => (
              <div key={p.id}>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">{p.label}</p>
                <PlatformCard platform={p.id} imageUrl={url} name={name || 'Your Brand'} caption={caption} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
