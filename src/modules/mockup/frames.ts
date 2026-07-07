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

// ---------- Scene / print mockups ----------

const businessCard: FrameDef = {
  id: 'business-card', label: 'Business Card', width: 900, height: 620,
  screen: { x: 250, y: 190, w: 400, h: 240, radius: 14 },
  drawFrame(ctx, w, h) {
    ctx.fillStyle = '#e4e4e7'
    ctx.fillRect(0, 0, w, h)
    ctx.save()
    ctx.translate(w / 2, h / 2)
    ctx.rotate(-0.06)
    ctx.translate(-w / 2, -h / 2)
    shadow(ctx, () => { roundedRectPath(ctx, 250, 190, 400, 240, 14); ctx.fillStyle = '#fff'; ctx.fill() }, 36, 20, 0.22)
    ctx.restore()
  },
}

const poster: FrameDef = {
  id: 'poster', label: 'Poster', width: 800, height: 1000,
  screen: { x: 140, y: 100, w: 520, h: 760, radius: 4 },
  drawFrame(ctx, w, h) {
    const grad = ctx.createLinearGradient(0, 0, 0, h)
    grad.addColorStop(0, '#e7e5e4')
    grad.addColorStop(1, '#d6d3d1')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
    shadow(ctx, () => { ctx.fillStyle = '#fff'; ctx.fillRect(120, 80, 560, 800) }, 40, 16, 0.2)
  },
}

const billboard: FrameDef = {
  id: 'billboard', label: 'Billboard', width: 1100, height: 700,
  screen: { x: 90, y: 60, w: 920, h: 420, radius: 4 },
  drawFrame(ctx, w) {
    const sky = ctx.createLinearGradient(0, 0, 0, 500)
    sky.addColorStop(0, '#bae6fd')
    sky.addColorStop(1, '#e0f2fe')
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, 500)
    ctx.fillStyle = '#a8a29e'
    ctx.fillRect(0, 500, w, 200)
    shadow(ctx, () => { ctx.fillStyle = '#27272a'; ctx.fillRect(70, 40, 960, 460) }, 30, 14, 0.25)
    ;[w / 2 - 220, w / 2 + 200].forEach((x) => { ctx.fillStyle = '#57534e'; ctx.fillRect(x, 500, 20, 160) })
  },
}

const packaging: FrameDef = {
  id: 'packaging', label: 'Packaging', width: 900, height: 700,
  screen: { x: 130, y: 130, w: 440, h: 440, radius: 6 },
  drawFrame(ctx, w, h) {
    ctx.fillStyle = '#f4f4f5'
    ctx.fillRect(0, 0, w, h)
    shadow(ctx, () => {
      ctx.fillStyle = '#fafafa'
      ctx.fillRect(110, 110, 480, 480)
      // side face (pseudo-3D)
      ctx.beginPath()
      ctx.moveTo(590, 110)
      ctx.lineTo(690, 160)
      ctx.lineTo(690, 590)
      ctx.lineTo(590, 590)
      ctx.closePath()
      ctx.fillStyle = '#d4d4d8'
      ctx.fill()
      // top face
      ctx.beginPath()
      ctx.moveTo(110, 110)
      ctx.lineTo(210, 60)
      ctx.lineTo(690, 60)
      ctx.lineTo(590, 110)
      ctx.closePath()
      ctx.fillStyle = '#e4e4e7'
      ctx.fill()
    }, 36, 18, 0.2)
  },
}

const signage: FrameDef = {
  id: 'signage', label: 'Signage', width: 900, height: 700,
  screen: { x: 100, y: 70, w: 700, h: 380, radius: 8 },
  drawFrame(ctx, w) {
    ctx.fillStyle = '#e0f2fe'
    ctx.fillRect(0, 0, w, 500)
    ctx.fillStyle = '#cbd5e1'
    ctx.fillRect(0, 500, w, 200)
    shadow(ctx, () => { roundedRectPath(ctx, 80, 50, 740, 420, 10); ctx.fillStyle = '#fff'; ctx.fill() }, 30, 14, 0.22)
    ctx.fillStyle = '#78716c'
    ctx.fillRect(w / 2 - 12, 470, 24, 140)
  },
}

export const deviceFrames: FrameDef[] = [macbook, iphone, android, tablet, monitor]
export const sceneFrames: FrameDef[] = [businessCard, poster, billboard, packaging, signage, macbook, iphone]

export function renderMockup(img: HTMLImageElement, frame: FrameDef): HTMLCanvasElement {
  const { canvas, ctx } = makeCanvas(frame.width, frame.height)
  frame.drawFrame(ctx, frame.width, frame.height)
  drawCoverImage(ctx, img, frame.screen.x, frame.screen.y, frame.screen.w, frame.screen.h, frame.screen.radius)
  frame.drawOverlay?.(ctx, frame.width, frame.height)
  return canvas
}
