export interface LoadedImage {
  id: string
  file: File
  url: string
  img: HTMLImageElement
  width: number
  height: number
}

let idCounter = 0
export function nextId() {
  idCounter += 1
  return `img_${Date.now()}_${idCounter}`
}

export function loadImageFile(file: File): Promise<LoadedImage> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      resolve({ id: nextId(), file, url, img, width: img.naturalWidth, height: img.naturalHeight })
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error(`Could not load image: ${file.name}`))
    }
    img.src = url
  })
}

export async function loadImageFiles(files: File[]): Promise<LoadedImage[]> {
  const results = await Promise.allSettled(files.map(loadImageFile))
  return results.filter((r): r is PromiseFulfilledResult<LoadedImage> => r.status === 'fulfilled').map((r) => r.value)
}

export type OutputFormat = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/avif'

export const FORMAT_EXT: Record<OutputFormat, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

let avifSupport: boolean | null = null
export async function supportsAvifEncode(): Promise<boolean> {
  if (avifSupport !== null) return avifSupport
  const canvas = document.createElement('canvas')
  canvas.width = 2
  canvas.height = 2
  const blob = await canvasToBlob(canvas, 'image/avif', 0.8).catch(() => null)
  avifSupport = !!blob && blob.type === 'image/avif'
  return avifSupport
}

export function canvasToBlob(canvas: HTMLCanvasElement, type: OutputFormat, quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Canvas encoding failed'))), type, quality)
  })
}

export function makeCanvas(width: number, height: number): { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D } {
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.round(width))
  canvas.height = Math.max(1, Math.round(height))
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('2D canvas context unavailable')
  return { canvas, ctx }
}

/** Draws a source rect from an image onto a destination canvas of the given output size (cover-fit crop + resize). */
export function drawCropped(
  img: HTMLImageElement,
  crop: { x: number; y: number; width: number; height: number },
  outWidth: number,
  outHeight: number,
  rotationDeg = 0,
  flipH = false,
  flipV = false,
): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(outWidth, outHeight)
  ctx.save()
  ctx.translate(outWidth / 2, outHeight / 2)
  if (rotationDeg) ctx.rotate((rotationDeg * Math.PI) / 180)
  ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1)
  ctx.drawImage(img, crop.x, crop.y, crop.width, crop.height, -outWidth / 2, -outHeight / 2, outWidth, outHeight)
  ctx.restore()
  return canvas
}

/** Center-crop (cover fit) an image into a target aspect ratio, then resize to exact output pixels. */
export function centerCoverCrop(img: HTMLImageElement, outWidth: number, outHeight: number): HTMLCanvasElement {
  const targetRatio = outWidth / outHeight
  const srcRatio = img.naturalWidth / img.naturalHeight
  let cw = img.naturalWidth
  let ch = img.naturalHeight
  if (srcRatio > targetRatio) {
    cw = img.naturalHeight * targetRatio
  } else {
    ch = img.naturalWidth / targetRatio
  }
  const cx = (img.naturalWidth - cw) / 2
  const cy = (img.naturalHeight - ch) / 2
  return drawCropped(img, { x: cx, y: cy, width: cw, height: ch }, outWidth, outHeight)
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function stripExtension(name: string) {
  const i = name.lastIndexOf('.')
  return i > 0 ? name.slice(0, i) : name
}

export async function findQualityForTargetSize(
  canvas: HTMLCanvasElement,
  type: OutputFormat,
  targetBytes: number,
): Promise<{ blob: Blob; quality: number }> {
  let lo = 0.02
  let hi = 1
  let best: { blob: Blob; quality: number } | null = null
  for (let i = 0; i < 8; i++) {
    const mid = (lo + hi) / 2
    const blob = await canvasToBlob(canvas, type, mid)
    if (blob.size > targetBytes) {
      hi = mid
    } else {
      best = { blob, quality: mid }
      lo = mid
    }
  }
  if (!best) best = { blob: await canvasToBlob(canvas, type, lo), quality: lo }
  return best
}
