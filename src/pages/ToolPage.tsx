import { lazy, Suspense } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { moduleBySlug } from '@/lib/registry'
import ComingSoon from './ComingSoon'

const moduleComponents: Record<string, ReturnType<typeof lazy>> = {
  'smart-crop': lazy(() => import('@/modules/smart-crop/SmartCrop')),
  'social-resizer': lazy(() => import('@/modules/social-resizer/SocialResizer')),
  compressor: lazy(() => import('@/modules/compressor/Compressor')),
  converter: lazy(() => import('@/modules/converter/Converter')),
  watermark: lazy(() => import('@/modules/watermark/Watermark')),
  favicon: lazy(() => import('@/modules/favicon/Favicon')),
  palette: lazy(() => import('@/modules/palette/Palette')),
  qr: lazy(() => import('@/modules/qr/QrGenerator')),
  'metadata-cleaner': lazy(() => import('@/modules/metadata-cleaner/MetadataCleaner')),
}

export default function ToolPage() {
  const { slug } = useParams()
  const mod = slug ? moduleBySlug(slug) : undefined
  if (!mod) return <Navigate to="/" replace />

  if (mod.status === 'soon') return <ComingSoon />

  const Component = moduleComponents[mod.slug]
  if (!Component) return <ComingSoon />

  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-zinc-400">Loading…</div>}>
      <Component />
    </Suspense>
  )
}
