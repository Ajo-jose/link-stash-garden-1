import { makeCanvas } from '@/lib/image'

export type Anchor = 'top-left' | 'top' | 'top-right' | 'left' | 'center' | 'right' | 'bottom-left' | 'bottom' | 'bottom-right'

export interface TextWatermarkSettings {
  kind: 'text'
  text: string
  color: string
  opacity: number
  fontSizePct: number
  rotation: number
  anchor: Anchor
  tile: boolean
}

export interface LogoWatermarkSettings {
  kind: 'logo'
  logo: HTMLImageElement
  scalePct: number
  opacity: number
  anchor: Anchor
}

export type WatermarkSettings = TextWatermarkSettings | LogoWatermarkSettings

function anchorPosition(anchor: Anchor, canvasW: number, canvasH: number, boxW: number, boxH: number, margin: number) {
  const x = anchor.includes('left') ? margin + boxW / 2
    : anchor.includes('right') ? canvasW - margin - boxW / 2
    : canvasW / 2
  const y = anchor.includes('top') ? margin + boxH / 2
    : anchor.includes('bottom') ? canvasH - margin - boxH / 2
    : canvasH / 2
  return { x, y }
}

export function renderWatermark(image: HTMLImageElement, settings: WatermarkSettings): HTMLCanvasElement {
  const w = image.naturalWidth
  const h = image.naturalHeight
  const { canvas, ctx } = makeCanvas(w, h)
  ctx.drawImage(image, 0, 0, w, h)
  ctx.globalAlpha = settings.opacity

  if (settings.kind === 'text') {
    const fontSize = Math.max(8, (settings.fontSizePct / 100) * w)
    ctx.fillStyle = settings.color
    ctx.font = `700 ${fontSize}px sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    const metrics = ctx.measureText(settings.text)

    if (settings.tile) {
      const stepX = metrics.width + fontSize * 2
      const stepY = fontSize * 4
      ctx.save()
      for (let y = -stepY; y < h + stepY; y += stepY) {
        for (let x = -stepX; x < w + stepX; x += stepX) {
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate((settings.rotation * Math.PI) / 180)
          ctx.fillText(settings.text, 0, 0)
          ctx.restore()
        }
      }
      ctx.restore()
    } else {
      const margin = fontSize
      const { x, y } = anchorPosition(settings.anchor, w, h, metrics.width, fontSize, margin)
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate((settings.rotation * Math.PI) / 180)
      ctx.fillText(settings.text, 0, 0)
      ctx.restore()
    }
  } else {
    const logoW = (settings.scalePct / 100) * w
    const logoH = logoW * (settings.logo.naturalHeight / settings.logo.naturalWidth)
    const margin = logoW * 0.2
    const { x, y } = anchorPosition(settings.anchor, w, h, logoW, logoH, margin)
    ctx.drawImage(settings.logo, x - logoW / 2, y - logoH / 2, logoW, logoH)
  }

  ctx.globalAlpha = 1
  return canvas
}
