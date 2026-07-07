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
  'prompt-sizes': lazy(() => import('@/modules/prompt-sizes/PromptSizes')),
  'pdf-thumbnails': lazy(() => import('@/modules/pdf-thumbnails/PdfThumbnails')),
  'screenshot-beautifier': lazy(() => import('@/modules/screenshot-beautifier/ScreenshotBeautifier')),
  'og-generator': lazy(() => import('@/modules/og-generator/OgGenerator')),
  'a11y-checker': lazy(() => import('@/modules/a11y-checker/AccessibilityChecker')),
  'file-naming': lazy(() => import('@/modules/file-naming/FileNaming')),
  'social-preview': lazy(() => import('@/modules/social-preview/SocialPreview')),
  'web-optimizer': lazy(() => import('@/modules/web-optimizer/WebOptimizer')),
  'logo-extractor': lazy(() => import('@/modules/logo-extractor/LogoExtractor')),
  'svg-converter': lazy(() => import('@/modules/svg-converter/SvgConverter')),
  'quality-checker': lazy(() => import('@/modules/quality-checker/QualityChecker')),
  mockup: lazy(() => import('@/modules/mockup/Mockup')),
  'device-mockup': lazy(() => import('@/modules/device-mockup/DeviceMockup')),
  'delivery-packager': lazy(() => import('@/modules/delivery-packager/DeliveryPackager')),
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
