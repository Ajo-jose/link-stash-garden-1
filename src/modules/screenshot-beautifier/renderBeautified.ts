import { makeCanvas } from '@/lib/image'
import { roundedRectPath } from '@/lib/canvasShapes'

export type ChromeStyle = 'none' | 'mac' | 'browser'
export type BackgroundStyle = 'solid' | 'gradient'

export interface BeautifySettings {
  padding: number
  radius: number
  shadow: number
  background: BackgroundStyle
  color1: string
  color2: string
  gradientAngle: number
  chrome: ChromeStyle
}

function drawChrome(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, barH: number, radius: number, style: ChromeStyle) {
  roundedRectPath(ctx, x, y, w, barH * 2, radius)
  ctx.save()
  ctx.clip()
  ctx.fillStyle = '#e4e4e7'
  ctx.fillRect(x, y, w, barH)
  ctx.restore()

  const dotY = y + barH / 2
  const dots = ['#ff5f57', '#febc2e', '#28c840']
  dots.forEach((c, i) => {
    ctx.beginPath()
    ctx.fillStyle = c
    ctx.arc(x + 20 + i * 18, dotY, 6, 0, Math.PI * 2)
    ctx.fill()
  })

  if (style === 'browser') {
    const barX = x + 90
    const barW = w - 180
    roundedRectPath(ctx, barX, dotY - 11, Math.max(40, barW), 22, 11)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
  }
}

export function renderBeautified(img: HTMLImageElement, settings: BeautifySettings): HTMLCanvasElement {
  const barH = settings.chrome === 'none' ? 0 : 34
  const w = img.naturalWidth + settings.padding * 2
  const h = img.naturalHeight + settings.padding * 2 + barH
  const { canvas, ctx } = makeCanvas(w, h)

  if (settings.background === 'solid') {
    ctx.fillStyle = settings.color1
    ctx.fillRect(0, 0, w, h)
  } else {
    const rad = (settings.gradientAngle * Math.PI) / 180
    const x1 = w / 2 - (Math.cos(rad) * w) / 2
    const y1 = h / 2 - (Math.sin(rad) * h) / 2
    const x2 = w / 2 + (Math.cos(rad) * w) / 2
    const y2 = h / 2 + (Math.sin(rad) * h) / 2
    const gradient = ctx.createLinearGradient(x1, y1, x2, y2)
    gradient.addColorStop(0, settings.color1)
    gradient.addColorStop(1, settings.color2)
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, w, h)
  }

  const contentX = settings.padding
  const contentY = settings.padding
  const contentW = img.naturalWidth
  const contentH = img.naturalHeight + barH

  if (settings.shadow > 0) {
    ctx.save()
    ctx.shadowColor = `rgba(0,0,0,${0.15 + (settings.shadow / 100) * 0.35})`
    ctx.shadowBlur = settings.shadow * 0.8
    ctx.shadowOffsetY = settings.shadow * 0.35
    roundedRectPath(ctx, contentX, contentY, contentW, contentH, settings.radius)
    ctx.fillStyle = '#000'
    ctx.fill()
    ctx.restore()
  }

  ctx.save()
  roundedRectPath(ctx, contentX, contentY, contentW, contentH, settings.radius)
  ctx.clip()
  ctx.fillStyle = '#fff'
  ctx.fillRect(contentX, contentY, contentW, contentH)
  if (settings.chrome !== 'none') {
    drawChrome(ctx, contentX, contentY, contentW, barH, settings.radius, settings.chrome)
  }
  ctx.drawImage(img, contentX, contentY + barH, contentW, img.naturalHeight)
  ctx.restore()

  return canvas
}
