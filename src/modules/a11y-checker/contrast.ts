export function hexToRgb(hex: string) {
  const clean = hex.replace('#', '')
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean
  const num = parseInt(full, 16)
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 }
}

export function rgbToHex(r: number, g: number, b: number) {
  return `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, '0')).join('')}`
}

function srgbToLinear(c: number) {
  const cs = c / 255
  return cs <= 0.03928 ? cs / 12.92 : Math.pow((cs + 0.055) / 1.055, 2.4)
}

export function relativeLuminance(hex: string) {
  const { r, g, b } = hexToRgb(hex)
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b)
}

export function contrastRatio(hex1: string, hex2: string) {
  const l1 = relativeLuminance(hex1)
  const l2 = relativeLuminance(hex2)
  const [lighter, darker] = l1 >= l2 ? [l1, l2] : [l2, l1]
  return (lighter + 0.05) / (darker + 0.05)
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
  return { h, s: s * 100, l: l * 100 }
}

export function hslToRgb(h: number, s: number, l: number) {
  const sn = s / 100, ln = l / 100
  const c = (1 - Math.abs(2 * ln - 1)) * sn
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = ln - c / 2
  let [r, g, b] = [0, 0, 0]
  if (h < 60) [r, g, b] = [c, x, 0]
  else if (h < 120) [r, g, b] = [x, c, 0]
  else if (h < 180) [r, g, b] = [0, c, x]
  else if (h < 240) [r, g, b] = [0, x, c]
  else if (h < 300) [r, g, b] = [x, 0, c]
  else [r, g, b] = [c, 0, x]
  return { r: (r + m) * 255, g: (g + m) * 255, b: (b + m) * 255 }
}

/** Nudges `fg` lighter or darker (in HSL lightness) until it reaches `target` contrast against `bg`. */
export function suggestFix(fg: string, bg: string, target: number): string | null {
  const { r, g, b } = hexToRgb(fg)
  const hsl = rgbToHsl(r, g, b)

  const search = (direction: 1 | -1) => {
    for (let l = hsl.l; direction > 0 ? l <= 100 : l >= 0; l += direction) {
      const rgb = hslToRgb(hsl.h, hsl.s, l)
      const hex = rgbToHex(rgb.r, rgb.g, rgb.b)
      if (contrastRatio(hex, bg) >= target) return { hex, delta: Math.abs(l - hsl.l) }
    }
    return null
  }

  const lighter = search(1)
  const darker = search(-1)
  if (lighter && darker) return (lighter.delta <= darker.delta ? lighter : darker).hex
  return (lighter ?? darker)?.hex ?? null
}
