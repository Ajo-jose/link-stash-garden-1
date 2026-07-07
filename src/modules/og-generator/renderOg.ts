import { makeCanvas } from '@/lib/image'

export interface OgSettings {
  title: string
  subtitle: string
  color1: string
  color2: string
  gradient: boolean
  textColor: string
  logo: HTMLImageElement | null
  align: 'left' | 'center'
}

const W = 1200
const H = 630

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const test = current ? `${current} ${word}` : word
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = word
    } else {
      current = test
    }
  }
  if (current) lines.push(current)
  return lines
}

export function renderOg(settings: OgSettings): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(W, H)

  if (settings.gradient) {
    const gradient = ctx.createLinearGradient(0, 0, W, H)
    gradient.addColorStop(0, settings.color1)
    gradient.addColorStop(1, settings.color2)
    ctx.fillStyle = gradient
  } else {
    ctx.fillStyle = settings.color1
  }
  ctx.fillRect(0, 0, W, H)

  const marginX = 80
  const contentW = W - marginX * 2
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = settings.align === 'center' ? 'center' : 'left'
  const anchorX = settings.align === 'center' ? W / 2 : marginX

  let cursorY = 240

  if (settings.logo) {
    const logoH = 72
    const logoW = logoH * (settings.logo.naturalWidth / settings.logo.naturalHeight)
    const logoX = settings.align === 'center' ? W / 2 - logoW / 2 : marginX
    ctx.drawImage(settings.logo, logoX, 96, logoW, logoH)
  }

  ctx.fillStyle = settings.textColor
  ctx.font = '700 64px sans-serif'
  const titleLines = wrapText(ctx, settings.title || 'Your headline here', contentW).slice(0, 3)
  titleLines.forEach((line) => {
    ctx.fillText(line, anchorX, cursorY)
    cursorY += 76
  })

  if (settings.subtitle) {
    cursorY += 12
    ctx.font = '400 32px sans-serif'
    ctx.globalAlpha = 0.82
    const subLines = wrapText(ctx, settings.subtitle, contentW).slice(0, 2)
    subLines.forEach((line) => {
      ctx.fillText(line, anchorX, cursorY)
      cursorY += 42
    })
    ctx.globalAlpha = 1
  }

  return canvas
}
