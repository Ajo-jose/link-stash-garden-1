import { makeCanvas } from '@/lib/image'

export interface PixelCrop {
  x: number
  y: number
  width: number
  height: number
}

export interface Flip {
  horizontal: boolean
  vertical: boolean
}

function getRadianAngle(degrees: number) {
  return (degrees * Math.PI) / 180
}

function rotatedBoundingBox(width: number, height: number, rotation: number) {
  const rotRad = getRadianAngle(rotation)
  return {
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  }
}

/** Crops (with rotation + flip) an image to `pixelCrop`, then resizes the result to outWidth x outHeight. */
export function cropAndResize(
  image: HTMLImageElement,
  pixelCrop: PixelCrop,
  rotation: number,
  flip: Flip,
  outWidth: number,
  outHeight: number,
): HTMLCanvasElement {
  const rotRad = getRadianAngle(rotation)
  const bbox = rotatedBoundingBox(image.naturalWidth, image.naturalHeight, rotation)
  const { canvas: rotCanvas, ctx: rotCtx } = makeCanvas(bbox.width, bbox.height)

  rotCtx.translate(bbox.width / 2, bbox.height / 2)
  rotCtx.rotate(rotRad)
  rotCtx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1)
  rotCtx.translate(-image.naturalWidth / 2, -image.naturalHeight / 2)
  rotCtx.drawImage(image, 0, 0)

  const { canvas: outCanvas, ctx: outCtx } = makeCanvas(outWidth, outHeight)
  outCtx.drawImage(
    rotCanvas,
    pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height,
    0, 0, outWidth, outHeight,
  )
  return outCanvas
}

/** Default center crop (no rotation/flip) matching a target aspect ratio, in the image's own pixel space. */
export function defaultCenterCrop(width: number, height: number, aspect: number): PixelCrop {
  const srcRatio = width / height
  let cw = width
  let ch = height
  if (srcRatio > aspect) {
    cw = height * aspect
  } else {
    ch = width / aspect
  }
  return { x: (width - cw) / 2, y: (height - ch) / 2, width: cw, height: ch }
}
