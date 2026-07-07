import { Heart, MessageCircle, Send, Bookmark, Share2, Repeat2, ThumbsUp, MoreHorizontal } from 'lucide-react'
import { Card } from '@/components/ui/Card'

interface PlatformCardProps {
  platform: 'instagram' | 'linkedin' | 'facebook' | 'x' | 'tiktok' | 'pinterest'
  imageUrl: string
  name: string
  caption: string
}

const AVATAR = (
  <div className="h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-accent to-accent-2" />
)

export function PlatformCard({ platform, imageUrl, name, caption }: PlatformCardProps) {
  if (platform === 'instagram') {
    return (
      <Card className="mx-auto w-full max-w-sm overflow-hidden p-0">
        <div className="flex items-center gap-2 p-3">{AVATAR}<span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{name}</span><MoreHorizontal className="ml-auto h-4 w-4 text-zinc-400" /></div>
        <img src={imageUrl} alt="" className="aspect-square w-full object-cover" />
        <div className="flex items-center gap-3 p-3 text-zinc-700 dark:text-zinc-200">
          <Heart className="h-5 w-5" /><MessageCircle className="h-5 w-5" /><Send className="h-5 w-5" /><Bookmark className="ml-auto h-5 w-5" />
        </div>
        <p className="px-3 pb-3 text-sm text-zinc-700 dark:text-zinc-200"><span className="font-semibold">{name}</span> {caption}</p>
      </Card>
    )
  }

  if (platform === 'x') {
    return (
      <Card className="mx-auto w-full max-w-sm overflow-hidden p-3">
        <div className="flex gap-2">
          {AVATAR}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1 text-sm"><span className="font-semibold text-zinc-800 dark:text-zinc-100">{name}</span><span className="text-zinc-400">@{name.toLowerCase().replace(/\s+/g, '')} · 2h</span></div>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-200">{caption}</p>
            <img src={imageUrl} alt="" className="mt-2 max-h-72 w-full rounded-2xl border border-zinc-200 object-cover dark:border-zinc-800" />
            <div className="mt-3 flex items-center justify-between text-zinc-400">
              <MessageCircle className="h-4 w-4" /><Repeat2 className="h-4 w-4" /><Heart className="h-4 w-4" /><Share2 className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>
    )
  }

  if (platform === 'linkedin' || platform === 'facebook') {
    return (
      <Card className="mx-auto w-full max-w-sm overflow-hidden p-0">
        <div className="flex items-center gap-2 p-3">
          {AVATAR}
          <div>
            <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{name}</p>
            <p className="text-xs text-zinc-400">{platform === 'linkedin' ? 'Marketing Lead · 2h' : '2h · 🌐'}</p>
          </div>
        </div>
        <p className="px-3 pb-2 text-sm text-zinc-700 dark:text-zinc-200">{caption}</p>
        <img src={imageUrl} alt="" className="w-full object-cover" style={{ aspectRatio: '1.91/1' }} />
        <div className="flex items-center gap-4 p-3 text-xs text-zinc-500 dark:text-zinc-400">
          <span className="flex items-center gap-1"><ThumbsUp className="h-3.5 w-3.5" /> 128</span>
          <span>34 comments</span>
          <span className="ml-auto">12 shares</span>
        </div>
      </Card>
    )
  }

  if (platform === 'pinterest') {
    return (
      <Card className="mx-auto w-full max-w-xs overflow-hidden p-0">
        <div className="relative">
          <img src={imageUrl} alt="" className="w-full object-cover" style={{ aspectRatio: '2/3' }} />
          <button className="absolute right-2 top-2 rounded-full bg-red-600 px-3 py-1.5 text-xs font-semibold text-white">Save</button>
        </div>
        <p className="px-3 pt-2 text-sm font-medium text-zinc-800 dark:text-zinc-100">{caption}</p>
        <div className="flex items-center gap-2 p-3">{AVATAR}<span className="text-xs text-zinc-500 dark:text-zinc-400">{name}</span></div>
      </Card>
    )
  }

  // tiktok
  return (
    <Card className="relative mx-auto aspect-[9/16] w-full max-w-[220px] overflow-hidden bg-black p-0">
      <img src={imageUrl} alt="" className="h-full w-full object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3">
        <p className="text-xs font-semibold text-white">@{name.toLowerCase().replace(/\s+/g, '')}</p>
        <p className="mt-0.5 text-xs text-white/90">{caption}</p>
      </div>
      <div className="absolute bottom-14 right-2 flex flex-col items-center gap-3 text-white">
        <Heart className="h-6 w-6" /><MessageCircle className="h-6 w-6" /><Share2 className="h-6 w-6" />
      </div>
    </Card>
  )
}
