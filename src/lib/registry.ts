import type { ComponentType } from 'react'
import {
  Crop, LayoutGrid, Gauge, Repeat, Stamp, Globe, Palette, QrCode, ShieldOff,
  ScanLine, FileImage, MonitorSmartphone, Tag, Contrast, FolderOutput, Grid3x3,
  Ruler, ScanEye, Package, Image as ImageIcon, Smartphone,
} from 'lucide-react'

export type ModuleStatus = 'available' | 'soon'

export interface ModuleDef {
  slug: string
  name: string
  short: string
  description: string
  icon: ComponentType<{ className?: string }>
  status: ModuleStatus
  category: 'Resize & Crop' | 'Enhance' | 'Brand & Export' | 'Organize & Analyze'
}

export const modules: ModuleDef[] = [
  { slug: 'smart-crop', name: 'Smart Crop', short: 'Crop to any size', description: 'Crop images to preset or custom dimensions with manual positioning, zoom, rotate and flip.', icon: Crop, status: 'available', category: 'Resize & Crop' },
  { slug: 'social-resizer', name: 'Bulk Social Media Resizer', short: 'Resize for every platform', description: 'Batch-resize images for Instagram, Facebook, LinkedIn, Pinterest, TikTok, YouTube and X.', icon: LayoutGrid, status: 'available', category: 'Resize & Crop' },
  { slug: 'prompt-sizes', name: 'Prompt Size Generator', short: 'Instant aspect variants', description: 'Instant aspect-ratio variants — 1:1, 4:5, 3:2, 16:9, 9:16, 21:9 — for AI prompts.', icon: Grid3x3, status: 'available', category: 'Resize & Crop' },
  { slug: 'compressor', name: 'Image Compressor', short: 'Shrink file size', description: 'Compress images by quality or target file size, with a live before/after comparison.', icon: Gauge, status: 'available', category: 'Enhance' },
  { slug: 'converter', name: 'Image Converter', short: 'Change file format', description: 'Convert images between PNG, JPEG, WebP and AVIF in batch.', icon: Repeat, status: 'available', category: 'Enhance' },
  { slug: 'logo-extractor', name: 'Logo Extractor', short: 'Cut out a flat background', description: 'Remove a solid-color background and auto-trim to a transparent PNG.', icon: ScanLine, status: 'available', category: 'Enhance' },
  { slug: 'svg-converter', name: 'SVG Converter', short: 'Vectorize an image', description: 'Trace a raster logo or image into a clean, scalable SVG.', icon: FileImage, status: 'available', category: 'Enhance' },
  { slug: 'web-optimizer', name: 'Web Image Optimizer', short: 'Responsive image sets', description: 'Responsive image sets, srcset generation and a performance score.', icon: Ruler, status: 'available', category: 'Enhance' },
  { slug: 'watermark', name: 'Watermark Tool', short: 'Protect your work', description: 'Apply a text or logo watermark across a batch of images.', icon: Stamp, status: 'available', category: 'Brand & Export' },
  { slug: 'favicon', name: 'Favicon Generator', short: 'All favicon sizes at once', description: 'Generate every favicon size plus favicon.ico and manifest.json from one image.', icon: Globe, status: 'available', category: 'Brand & Export' },
  { slug: 'qr', name: 'QR Generator', short: 'Styled QR codes', description: 'Generate a styled QR code with custom colors and an embedded logo.', icon: QrCode, status: 'available', category: 'Brand & Export' },
  { slug: 'mockup', name: 'Mockup Generator', short: 'Business card, poster & more', description: 'Business card, laptop, poster, billboard, packaging and signage mockups.', icon: MonitorSmartphone, status: 'available', category: 'Brand & Export' },
  { slug: 'device-mockup', name: 'Device Mockup Generator', short: 'MacBook, iPhone & more', description: 'MacBook, iPhone, Android, tablet and monitor device frames.', icon: Smartphone, status: 'available', category: 'Brand & Export' },
  { slug: 'screenshot-beautifier', name: 'Screenshot Beautifier', short: 'Dress up a screenshot', description: 'Rounded corners, drop shadows, gradient backgrounds and browser chrome.', icon: MonitorSmartphone, status: 'available', category: 'Brand & Export' },
  { slug: 'og-generator', name: 'Open Graph Generator', short: 'Social share images', description: 'Generate a 1200×630 social share image from title, subtitle, logo and brand colors.', icon: Tag, status: 'available', category: 'Brand & Export' },
  { slug: 'social-preview', name: 'Social Preview', short: 'See it in the feed', description: 'Preview how an asset renders on Instagram, LinkedIn, Facebook, X, TikTok and Pinterest.', icon: ScanEye, status: 'available', category: 'Brand & Export' },
  { slug: 'delivery-packager', name: 'Delivery Packager', short: 'Ship a client-ready ZIP', description: 'Organize final assets into folders with an inventory and a brand guideline, ready to ship.', icon: Package, status: 'available', category: 'Brand & Export' },
  { slug: 'palette', name: 'Color Palette Extractor', short: 'Pull colors from an image', description: 'Extract the dominant colors from an image as HEX, RGB, HSL and nearest Tailwind swatch.', icon: Palette, status: 'available', category: 'Organize & Analyze' },
  { slug: 'metadata-cleaner', name: 'Metadata Cleaner', short: 'Strip EXIF & GPS', description: 'See and remove hidden EXIF data — GPS, camera model, timestamps — before you share an image.', icon: ShieldOff, status: 'available', category: 'Organize & Analyze' },
  { slug: 'a11y-checker', name: 'Accessibility Checker', short: 'WCAG contrast checker', description: 'Contrast checking, WCAG compliance and a suggested fix when a pair fails.', icon: Contrast, status: 'available', category: 'Organize & Analyze' },
  { slug: 'file-naming', name: 'File Naming Generator', short: 'Batch rename', description: 'Token-based batch renaming with versioning, previewed before you export.', icon: Tag, status: 'available', category: 'Organize & Analyze' },
  { slug: 'quality-checker', name: 'Image Quality Checker', short: 'Blur, exposure & sizing', description: 'Blur, low-resolution, exposure and composition scoring — no upload leaves your browser.', icon: ImageIcon, status: 'available', category: 'Organize & Analyze' },
  { slug: 'pdf-thumbnails', name: 'PDF Thumbnail Generator', short: 'Preview & export pages', description: 'Preview and export page thumbnails from a PDF.', icon: FolderOutput, status: 'available', category: 'Organize & Analyze' },
]

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug)
export const categories = ['Resize & Crop', 'Enhance', 'Brand & Export', 'Organize & Analyze'] as const
