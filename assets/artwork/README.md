# Artwork

Project photography for the frames on the gallery wall.

A case study shows a photograph when it carries an `image` field in
`src/case-studies.js`:

```js
{ client:'Uptown Dubai', image:'assets/artwork/uptown-dubai.jpg', ... }
```

Without that field — or if the file is missing — the frame keeps its painted
stand-in, generated from the client name. Both kinds hang together on the same
wall, so the collection can be filled in a few studies at a time.

## Preparing a file

- **Name** it after the client, lowercase and hyphenated: `uptown-dubai.jpg`.
- **Crop** is automatic: the image is cover-fitted to its frame, centred, and
  never stretched. Landscape studies use a 4:3 frame, portrait ones 3:4 — keep
  the subject near the middle so neither crop loses it.
- **Size** at roughly 1600px on the long edge, JPEG quality ~80. The wall draws
  photographs into a 1024px texture, so anything larger is download weight for
  no visible gain.
- **Orientation** should match the study's `size` field (`landscape` or
  `portrait`); the field is what decides the frame's shape on the wall.
