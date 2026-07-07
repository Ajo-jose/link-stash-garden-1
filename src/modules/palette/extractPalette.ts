import { makeCanvas } from '@/lib/image'

export interface Swatch {
  r: number
  g: number
  b: number
  population: number
}

export function extractPalette(img: HTMLImageElement, count = 6): Swatch[] {
  const maxDim = 150
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight))
  const w = Math.max(1, Math.round(img.naturalWidth * scale))
  const h = Math.max(1, Math.round(img.naturalHeight * scale))
  const { ctx } = makeCanvas(w, h)
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)

  const pixels: [number, number, number][] = []
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue
    pixels.push([data[i], data[i + 1], data[i + 2]])
  }
  if (!pixels.length) return []

  // Seed centroids by luminance-sorted even spacing (a cheap stand-in for k-means++).
  const sorted = [...pixels].sort((a, b) => (a[0] * 0.3 + a[1] * 0.59 + a[2] * 0.11) - (b[0] * 0.3 + b[1] * 0.59 + b[2] * 0.11))
  const k = Math.min(count, sorted.length)
  let centroids: [number, number, number][] = Array.from({ length: k }, (_, i) => sorted[Math.floor((i + 0.5) * (sorted.length / k))])

  let assignments = new Array(pixels.length).fill(0)
  for (let iter = 0; iter < 8; iter++) {
    for (let p = 0; p < pixels.length; p++) {
      let best = 0
      let bestDist = Infinity
      for (let c = 0; c < centroids.length; c++) {
        const dr = pixels[p][0] - centroids[c][0]
        const dg = pixels[p][1] - centroids[c][1]
        const db = pixels[p][2] - centroids[c][2]
        const dist = dr * dr + dg * dg + db * db
        if (dist < bestDist) { bestDist = dist; best = c }
      }
      assignments[p] = best
    }
    const sums = Array.from({ length: k }, () => [0, 0, 0, 0])
    for (let p = 0; p < pixels.length; p++) {
      const c = assignments[p]
      sums[c][0] += pixels[p][0]
      sums[c][1] += pixels[p][1]
      sums[c][2] += pixels[p][2]
      sums[c][3] += 1
    }
    centroids = centroids.map((c, i) => (sums[i][3] > 0
      ? [Math.round(sums[i][0] / sums[i][3]), Math.round(sums[i][1] / sums[i][3]), Math.round(sums[i][2] / sums[i][3])]
      : c))
  }

  const populations = new Array(k).fill(0)
  assignments.forEach((c) => { populations[c] += 1 })

  return centroids
    .map((c, i) => ({ r: c[0], g: c[1], b: c[2], population: populations[i] }))
    .filter((s) => s.population > 0)
    .sort((a, b) => b.population - a.population)
}

export function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

export function rgbToHsl(r: number, g: number, b: number) {
  const rn = r / 255, gn = g / 255, bn = b / 255
  const max = Math.max(rn, gn, bn), min = Math.min(rn, gn, bn)
  let h = 0, s = 0
  const l = (max + min) / 2
  const d = max - min
  if (d !== 0) {
    s = d / (1 - Math.abs(2 * l - 1))
    switch (max) {
      case rn: h = 60 * (((gn - bn) / d) % 6); break
      case gn: h = 60 * ((bn - rn) / d + 2); break
      default: h = 60 * ((rn - gn) / d + 4)
    }
  }
  if (h < 0) h += 360
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) }
}

const TAILWIND_500: Record<string, string> = {
  slate: '#64748b', gray: '#6b7280', zinc: '#71717a', neutral: '#737373', stone: '#78716c',
  red: '#ef4444', orange: '#f97316', amber: '#f59e0b', yellow: '#eab308', lime: '#84cc16',
  green: '#22c55e', emerald: '#10b981', teal: '#14b8a6', cyan: '#06b6d4', sky: '#0ea5e9',
  blue: '#3b82f6', indigo: '#6366f1', violet: '#8b5cf6', purple: '#a855f7', fuchsia: '#d946ef',
  pink: '#ec4899', rose: '#f43f5e',
}

export function nearestTailwind(r: number, g: number, b: number) {
  let best = ''
  let bestDist = Infinity
  for (const [name, hex] of Object.entries(TAILWIND_500)) {
    const rr = parseInt(hex.slice(1, 3), 16)
    const gg = parseInt(hex.slice(3, 5), 16)
    const bb = parseInt(hex.slice(5, 7), 16)
    const dist = (r - rr) ** 2 + (g - gg) ** 2 + (b - bb) ** 2
    if (dist < bestDist) { bestDist = dist; best = name }
  }
  return `${best}-500`
}
