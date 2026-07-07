import { makeCanvas } from '@/lib/image'

export interface QualityReport {
  overall: number
  blur: { score: number; label: string; variance: number }
  exposure: { score: number; label: string; meanBrightness: number }
  resolution: { score: number; label: string; width: number; height: number }
  composition: { score: number; label: string }
}

function labelFor(score: number, labels: [string, string, string]) {
  if (score >= 70) return labels[0]
  if (score >= 40) return labels[1]
  return labels[2]
}

export function analyzeQuality(img: HTMLImageElement): QualityReport {
  const width = img.naturalWidth
  const height = img.naturalHeight

  const maxDim = 320
  const scale = Math.min(1, maxDim / Math.max(width, height))
  const w = Math.max(3, Math.round(width * scale))
  const h = Math.max(3, Math.round(height * scale))
  const { ctx } = makeCanvas(w, h)
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  const gray = new Float32Array(w * h)
  let brightnessSum = 0
  let darkClipped = 0
  let brightClipped = 0
  for (let i = 0, p = 0; i < data.length; i += 4, p++) {
    const g = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    gray[p] = g
    brightnessSum += g
    if (g < 20) darkClipped++
    if (g > 235) brightClipped++
  }
  const meanBrightness = brightnessSum / gray.length

  // Laplacian variance (blur estimate) + edge-energy map (for composition).
  let lapSum = 0
  let lapSumSq = 0
  let count = 0
  const edge = new Float32Array(w * h)
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const idx = y * w + x
      const lap = gray[idx - w] + gray[idx + w] + gray[idx - 1] + gray[idx + 1] - 4 * gray[idx]
      lapSum += lap
      lapSumSq += lap * lap
      edge[idx] = Math.abs(lap)
      count++
    }
  }
  const lapMean = lapSum / count
  const variance = lapSumSq / count - lapMean * lapMean

  // Composition: center-of-mass of edge energy vs nearest rule-of-thirds intersection.
  let ex = 0, ey = 0, eTotal = 0
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const e = edge[y * w + x]
      ex += x * e
      ey += y * e
      eTotal += e
    }
  }
  let compositionScore = 50
  if (eTotal > 0) {
    const cx = ex / eTotal / w
    const cy = ey / eTotal / h
    const thirds = [1 / 3, 2 / 3]
    let best = Infinity
    for (const tx of thirds) for (const ty of thirds) {
      const d = Math.hypot(cx - tx, cy - ty)
      if (d < best) best = d
    }
    const diag = Math.SQRT2
    compositionScore = Math.round(Math.max(0, Math.min(100, 100 * (1 - best / (diag * 0.5)))))
  }

  const blurScore = Math.round(Math.max(0, Math.min(100, variance / 6)))
  const clippedPct = (darkClipped + brightClipped) / gray.length
  const exposureBalance = 1 - Math.abs(meanBrightness - 128) / 128
  const exposureScore = Math.round(Math.max(0, Math.min(100, exposureBalance * 100 - clippedPct * 150)))

  const shortSide = Math.min(width, height)
  const resolutionScore = shortSide >= 1080 ? 100 : shortSide >= 720 ? 80 : shortSide >= 480 ? 55 : shortSide >= 240 ? 30 : 10

  const overall = Math.round(blurScore * 0.35 + exposureScore * 0.25 + resolutionScore * 0.2 + compositionScore * 0.2)

  return {
    overall,
    blur: { score: blurScore, label: labelFor(blurScore, ['Sharp', 'Slightly soft', 'Blurry']), variance: Math.round(variance) },
    exposure: { score: exposureScore, label: labelFor(exposureScore, ['Well exposed', 'Slightly off', 'Poor exposure']), meanBrightness: Math.round(meanBrightness) },
    resolution: { score: resolutionScore, label: labelFor(resolutionScore, ['High resolution', 'Usable', 'Low resolution']), width, height },
    composition: { score: compositionScore, label: labelFor(compositionScore, ['Balanced', 'Off-center', 'Very off-center']) },
  }
}
