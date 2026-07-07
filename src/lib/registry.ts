import type { ComponentType } from 'react'
import {
  Crop, LayoutGrid, Gauge, Repeat, Stamp, Globe, Palette, QrCode, ShieldOff,
  Wand2, ArrowUpRight, ScanLine, FileImage, Type, ImagePlus, Layers,
  MonitorSmartphone, Tag, Sparkles, Contrast, FolderOutput, Grid3x3,
  Eye, Ruler, ScanEye, Package, Image as ImageIcon,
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
  { slug: 'compressor', name: 'Image Compressor', short: 'Shrink file size', description: 'Compress images by quality or target file size, with a live before/after comparison.', icon: Gauge, status: 'available', category: 'Enhance' },
  { slug: 'converter', name: 'Image Converter', short: 'Change file format', description: 'Convert images between PNG, JPEG, WebP and AVIF in batch.', icon: Repeat, status: 'available', category: 'Enhance' },
  { slug: 'watermark', name: 'Watermark Tool', short: 'Protect your work', description: 'Apply a text or logo watermark across a batch of images.', icon: Stamp, status: 'available', category: 'Brand & Export' },
  { slug: 'favicon', name: 'Favicon Generator', short: 'All favicon sizes at once', description: 'Generate every favicon size plus favicon.ico and manifest.json from one image.', icon: Globe, status: 'available', category: 'Brand & Export' },
  { slug: 'palette', name: 'Color Palette Extractor', short: 'Pull colors from an image', description: 'Extract the dominant colors from an image as HEX, RGB, HSL and nearest Tailwind swatch.', icon: Palette, status: 'available', category: 'Organize & Analyze' },
  { slug: 'qr', name: 'QR Generator', short: 'Styled QR codes', description: 'Generate a styled QR code with custom colors and an embedded logo.', icon: QrCode, status: 'available', category: 'Brand & Export' },
  { slug: 'metadata-cleaner', name: 'Metadata Cleaner', short: 'Strip EXIF & GPS', description: 'See and remove hidden EXIF data — GPS, camera model, timestamps — before you share an image.', icon: ShieldOff, status: 'available', category: 'Organize & Analyze' },

  { slug: 'bg-remove', name: 'AI Background Removal', short: 'Coming soon', description: 'Automatic subject detection with transparent, color, gradient or custom backgrounds.', icon: Wand2, status: 'soon', category: 'Enhance' },
  { slug: 'upscaler', name: 'Image Upscaler', short: 'Coming soon', description: '2x/4x AI upscaling with sharpening and noise reduction.', icon: ArrowUpRight, status: 'soon', category: 'Enhance' },
  { slug: 'logo-extractor', name: 'Logo Extractor', short: 'Coming soon', description: 'Detect a logo, remove its background and auto-trim to a transparent PNG.', icon: ScanLine, status: 'soon', category: 'Brand & Export' },
  { slug: 'svg-converter', name: 'SVG Converter', short: 'Coming soon', description: 'Vectorize a PNG logo into a clean SVG.', icon: FileImage, status: 'soon', category: 'Enhance' },
  { slug: 'filename-generator', name: 'AI Filename Generator', short: 'Coming soon', description: 'SEO-friendly batch filenames with keyword suggestions.', icon: Type, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'alt-text', name: 'Alt Text Generator', short: 'Coming soon', description: 'Accessible alt text, SEO description, social captions and keywords.', icon: ImagePlus, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'brand-kit', name: 'Brand Kit Generator', short: 'Coming soon', description: 'Extract colors, type, buttons, spacing and radii into a shareable brand guideline.', icon: Layers, status: 'soon', category: 'Brand & Export' },
  { slug: 'mockup', name: 'Mockup Generator', short: 'Coming soon', description: 'Business card, laptop, phone, poster, billboard and packaging mockups.', icon: MonitorSmartphone, status: 'soon', category: 'Brand & Export' },
  { slug: 'pdf-thumbnails', name: 'PDF Thumbnail Generator', short: 'Coming soon', description: 'Preview and export page thumbnails from a PDF.', icon: FolderOutput, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'screenshot-beautifier', name: 'Screenshot Beautifier', short: 'Coming soon', description: 'Rounded corners, drop shadows, gradient backgrounds and browser chrome.', icon: MonitorSmartphone, status: 'soon', category: 'Brand & Export' },
  { slug: 'device-mockup', name: 'Device Mockup Generator', short: 'Coming soon', description: 'MacBook, iPhone, Android, tablet and monitor device frames.', icon: MonitorSmartphone, status: 'soon', category: 'Brand & Export' },
  { slug: 'categorizer', name: 'AI Image Categorizer', short: 'Coming soon', description: 'Auto-sort logos, icons, people, products and illustrations into folders.', icon: Sparkles, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'og-generator', name: 'Open Graph Generator', short: 'Coming soon', description: 'Generate a 1200×630 social share image from title, subtitle, logo and brand colors.', icon: Tag, status: 'soon', category: 'Brand & Export' },
  { slug: 'sensitive-blur', name: 'Sensitive Information Blur', short: 'Coming soon', description: 'Auto-detect and blur emails, phone numbers, cards and faces.', icon: Eye, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'a11y-checker', name: 'Accessibility Checker', short: 'Coming soon', description: 'Contrast checking, WCAG compliance and suggested fixes.', icon: Contrast, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'file-naming', name: 'File Naming Generator', short: 'Coming soon', description: 'Agency naming conventions with versioning and batch rename.', icon: Tag, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'social-preview', name: 'Social Preview', short: 'Coming soon', description: 'Preview how an asset renders on Instagram, LinkedIn, Facebook, X, TikTok and Pinterest.', icon: ScanEye, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'web-optimizer', name: 'Web Image Optimizer', short: 'Coming soon', description: 'Responsive image sets, srcset generation and a performance score.', icon: Ruler, status: 'soon', category: 'Enhance' },
  { slug: 'prompt-sizes', name: 'Prompt Size Generator', short: 'Coming soon', description: 'Instant aspect-ratio variants — 1:1, 4:5, 3:2, 16:9, 9:16, 21:9 — for AI prompts.', icon: Grid3x3, status: 'soon', category: 'Resize & Crop' },
  { slug: 'quality-checker', name: 'AI Image Quality Checker', short: 'Coming soon', description: 'Blur, low-resolution, lighting and composition scoring.', icon: ImageIcon, status: 'soon', category: 'Organize & Analyze' },
  { slug: 'delivery-packager', name: 'Delivery Packager', short: 'Coming soon', description: 'Organize final assets into folders with previews and a brand guideline, ready to ship.', icon: Package, status: 'soon', category: 'Brand & Export' },
]

export const moduleBySlug = (slug: string) => modules.find((m) => m.slug === slug)
export const categories = ['Resize & Crop', 'Enhance', 'Brand & Export', 'Organize & Analyze'] as const
