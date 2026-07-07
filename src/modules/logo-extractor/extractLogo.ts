import { makeCanvas } from '@/lib/image'

export interface ExtractResult {
  canvas: HTMLCanvasElement
  bgColor: { r: number; g: number; b: number }
}

/** Samples the four corners to estimate a flat background color. */
function sampleBackground(data: Uint8ClampedArray, w: number, h: number) {
  const corners = [
    [0, 0], [w - 1, 0], [0, h - 1], [w - 1, h - 1],
  ]
  let r = 0, g = 0, b = 0
  corners.forEach(([x, y]) => {
    const i = (y * w + x) * 4
    r += data[i]; g += data[i + 1]; b += data[i + 2]
  })
  return { r: r / 4, g: g / 4, b: b / 4 }
}

export function extractLogo(img: HTMLImageElement, threshold: number, feather = 24): ExtractResult {
  const w = img.naturalWidth
  const h = img.naturalHeight
  const { canvas, ctx } = makeCanvas(w, h)
  ctx.drawImage(img, 0, 0, w, h)
  const imageData = ctx.getImageData(0, 0, w, h)
  const { data } = imageData
  const bg = sampleBackground(data, w, h)

  let minX = w, minY = h, maxX = 0, maxY = 0

  for (let i = 0; i < data.length; i += 4) {
    const dr = data[i] - bg.r
    const dg = data[i + 1] - bg.g
    const db = data[i + 2] - bg.b
    const dist = Math.sqrt(dr * dr + dg * dg + db * db)
    if (dist <= threshold) {
      data[i + 3] = 0
    } else if (dist <= threshold + feather) {
      data[i + 3] = Math.round(((dist - threshold) / feather) * 255)
    }
    if (data[i + 3] > 8) {
      const pixelIndex = i / 4
      const x = pixelIndex % w
      const y = Math.floor(pixelIndex / w)
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }

  ctx.putImageData(imageData, 0, 0)

  if (maxX <= minX || maxY <= minY) {
    return { canvas, bgColor: bg }
  }

  const pad = 8
  const trimX = Math.max(0, minX - pad)
  const trimY = Math.max(0, minY - pad)
  const trimW = Math.min(w, maxX + pad) - trimX
  const trimH = Math.min(h, maxY + pad) - trimY

  const { canvas: outCanvas, ctx: outCtx } = makeCanvas(trimW, trimH)
  outCtx.drawImage(canvas, trimX, trimY, trimW, trimH, 0, 0, trimW, trimH)

  return { canvas: outCanvas, bgColor: bg }
}
