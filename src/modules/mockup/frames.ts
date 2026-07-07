import { makeCanvas } from '@/lib/image'
import { roundedRectPath, drawCoverImage } from '@/lib/canvasShapes'

export interface ScreenRect { x: number; y: number; w: number; h: number; radius: number }

export interface FrameDef {
  id: string
  label: string
  width: number
  height: number
  screen: ScreenRect
  drawFrame: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
  drawOverlay?: (ctx: CanvasRenderingContext2D, w: number, h: number) => void
}

function shadow(ctx: CanvasRenderingContext2D, fn: () => void, blur = 40, y = 18, alpha = 0.28) {
  ctx.save()
  ctx.shadowColor = `rgba(0,0,0,${alpha})`
  ctx.shadowBlur = blur
  ctx.shadowOffsetY = y
  fn()
  ctx.restore()
}

// ---------- Device frames ----------

const macbook: FrameDef = {
  id: 'macbook', label: 'MacBook', width: 1100, height: 760,
  screen: { x: 130, y: 56, w: 840, h: 526, radius: 10 },
  drawFrame(ctx, w) {
    shadow(ctx, () => { roundedRectPath(ctx, 110, 36, 880, 566, 20); ctx.fillStyle = '#1f2126'; ctx.fill() })
    roundedRectPath(ctx, 130, 56, 840, 526, 8)
    ctx.fillStyle = '#000'
    ctx.fill()
    // hinge base
    const baseTop = 602
    ctx.beginPath()
    ctx.moveTo(60, baseTop)
    ctx.lineTo(w - 60, baseTop)
    ctx.lineTo(w - 20, baseTop + 26)
    ctx.lineTo(20, baseTop + 26)
    ctx.closePath()
    ctx.fillStyle = '#d4d4d8'
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(w / 2 - 60, baseTop + 8)
    ctx.lineTo(w / 2 + 60, baseTop + 8)
    ctx.lineTo(w / 2 + 44, baseTop + 16)
    ctx.lineTo(w / 2 - 44, baseTop + 16)
    ctx.closePath()
    ctx.fillStyle = '#b8bac0'
    ctx.fill()
  },
}

const iphone: FrameDef = {
  id: 'iphone', label: 'iPhone', width: 420, height: 860,
  screen: { x: 18, y: 18, w: 384, h: 824, radius: 46 },
  drawFrame(ctx, w, h) {
    shadow(ctx, () => { roundedRectPath(ctx, 0, 0, w, h, 64); ctx.fillStyle = '#101114'; ctx.fill() }, 50, 22, 0.3)
  },
  drawOverlay(ctx, w) {
    roundedRectPath(ctx, w / 2 - 70, 34, 140, 34, 17)
    ctx.fillStyle = '#0a0a0c'
    ctx.fill()
  },
}

const android: FrameDef = {
  id: 'android', label: 'Android', width: 420, height: 860,
  screen: { x: 14, y: 14, w: 392, h: 832, radius: 28 },
  drawFrame(ctx, w, h) {
    shadow(ctx, () => { roundedRectPath(ctx, 0, 0, w, h, 40); ctx.fillStyle = '#1c1c1e'; ctx.fill() }, 50, 22, 0.3)
  },
  drawOverlay(ctx, w) {
    ctx.beginPath()
    ctx.arc(w / 2, 34, 8, 0, Math.PI * 2)
    ctx.fillStyle = '#0a0a0c'
    ctx.fill()
  },
}

const tablet: FrameDef = {
  id: 'tablet', label: 'Tablet', width: 700, height: 940,
  screen: { x: 34, y: 34, w: 632, h: 872, radius: 14 },
  drawFrame(ctx, w, h) {
    shadow(ctx, () => { roundedRectPath(ctx, 0, 0, w, h, 46); ctx.fillStyle = '#202024'; ctx.fill() }, 50, 22, 0.3)
  },
  drawOverlay(ctx, w) {
    ctx.beginPath()
    ctx.arc(w / 2, 18, 5, 0, Math.PI * 2)
    ctx.fillStyle = '#0a0a0c'
    ctx.fill()
  },
}

const monitor: FrameDef = {
  id: 'monitor', label: 'Desktop Monitor', width: 1100, height: 780,
  screen: { x: 90, y: 50, w: 920, h: 560, radius: 6 },
  drawFrame(ctx, w) {
    shadow(ctx, () => { roundedRectPath(ctx, 70, 30, 960, 600, 16); ctx.fillStyle = '#18181b'; ctx.fill() })
    // stand neck
    ctx.beginPath()
    ctx.moveTo(w / 2 - 40, 630)
    ctx.lineTo(w / 2 + 40, 630)
    ctx.lineTo(w / 2 + 60, 700)
    ctx.lineTo(w / 2 - 60, 700)
    ctx.closePath()
    ctx.fillStyle = '#3f3f46'
    ctx.fill()
    // base
    roundedRectPath(ctx, w / 2 - 160, 700, 320, 22, 10)
    ctx.fillStyle = '#3f3f46'
    ctx.fill()
  },
}

export const deviceFrames: FrameDef[] = [macbook, iphone, android, tablet, monitor]

export function renderMockup(img: HTMLImageElement, frame: FrameDef): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(frame.width, frame.height)
  frame.drawFrame(ctx, frame.width, frame.height)
  drawCoverImage(ctx, img, frame.screen.x, frame.screen.y, frame.screen.w, frame.screen.h, frame.screen.radius)
  frame.drawOverlay?.(ctx, frame.width, frame.height)
  return canvas
}
