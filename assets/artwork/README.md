# Artwork

Project photography for the frames on the gallery wall.

A case study shows a photograph when it carries an `image` field in
`src/case-studies.js`:

```js
{ client:'Uptown Dubai', image:'assets/artwork/uptown-dubai.webp', focus:[0.72,0.5], ... }
```

Without that field — or if the file is missing — the frame keeps its painted
stand-in, generated from the client name. Both kinds hang together on the same
wall, so the collection can be filled in a few studies at a time.

## Preparing a file

- **Crop** is automatic: the image is cover-fitted to its frame and never
  stretched. `focus` says where the crop should hold on, in 0–1 image
  coordinates — `[0.5,0.5]` (the default) centres it, `[1,0.5]` keeps the right
  edge. Portrait frames keep under half the width of a widescreen source, so a
  subject off to one side needs this.
- **Size** at roughly 1600px on the long edge, WebP quality ~85. The wall draws
  photographs into a 1024px texture, so anything larger is download weight for
  no visible gain.
- **Shape** should suit the frame the study hangs in — the `size` field in
  `src/case-studies.js` decides that, and either value can be changed if a
  photograph works better the other way round.

## Filenames

| File | Case study | Frame |
| --- | --- | --- |
| `miraggio.webp` | Miraggio | landscape (4:3) |
| `maison-margiela-residences.webp` | Maison Margiela Residences | portrait (3:4) |
| `mr-c-residences.webp` | Mr. C Residences | landscape (4:3) |
| `royal-collection.webp` | Royal Collection | portrait (3:4) |
| `palm-jumeirah-residences.webp` | Palm Jumeirah Residences | landscape (4:3) |
| `meraas.webp` | Meraas | portrait (3:4) |
| `bvlgari-lighthouse.webp` | Bvlgari Lighthouse | landscape (4:3) |
| `uptown-dubai.webp` | Uptown Dubai | portrait (3:4) |
| `eagle-hill.webp` | Eagle Hill | landscape (4:3) |
| `w-residences.webp` | W Residences | portrait (3:4) |
| `marjan.webp` | Marjan | landscape (4:3) |
| `lustica-bay.webp` | Luštica Bay | portrait (3:4) |
