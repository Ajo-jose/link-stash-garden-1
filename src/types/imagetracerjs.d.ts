declare module 'imagetracerjs' {
  interface ImageTracerOptions {
    ltres?: number
    qtres?: number
    pathomit?: number
    rightangleenhance?: boolean
    colorsampling?: number
    numberofcolors?: number
    mincolorratio?: number
    colorquantcycles?: number
    scale?: number
    strokewidth?: number
    linefilter?: boolean
    roundcoords?: number
    viewbox?: boolean
    desc?: boolean
  }

  interface ImageTracerStatic {
    imagedataToSVG(imageData: ImageData, options?: ImageTracerOptions): string
  }

  const ImageTracer: ImageTracerStatic
  export default ImageTracer
}
