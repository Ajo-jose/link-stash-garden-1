# Creative Asset Toolkit

A browser-based toolkit for processing, optimizing, organizing and exporting creative assets — no design software required. Built with React, Vite, TypeScript and Tailwind CSS. All processing happens client-side via the Canvas API.

## Available tools

- **Smart Crop** — preset or custom-size cropping with per-image position, zoom, rotation and flip
- **Bulk Social Media Resizer** — batch resize to Instagram, Facebook, LinkedIn, Pinterest, TikTok, YouTube and X specs
- **Image Compressor** — compress by quality or exact target size, with a before/after comparison
- **Image Converter** — convert between PNG, JPEG, WebP and AVIF
- **Watermark Tool** — text or logo watermarks across a batch
- **Favicon Generator** — every favicon size, favicon.ico and a web manifest from one image
- **Color Palette Extractor** — dominant colors as HEX/RGB/HSL and nearest Tailwind swatch
- **QR Generator** — styled QR codes with custom colors and an embedded logo
- **Metadata Cleaner** — inspect and strip EXIF/GPS data

The remaining modules from the product spec (AI background removal, upscaling, OCR, etc.) are wired into the navigation as "Coming soon" and are the next phase of work.

## Development

```bash
npm install
npm run dev      # start the dev server
npm run build     # typecheck + production build
npm run lint      # oxlint
```
