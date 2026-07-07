/** Packs one or more PNG images into a single .ico file (modern ICO format embeds PNG data directly). */
export async function buildIco(pngs: { size: number; blob: Blob }[]): Promise<Blob> {
  const buffers = await Promise.all(pngs.map((p) => p.blob.arrayBuffer()))
  const headerSize = 6
  const entrySize = 16
  const dataOffset0 = headerSize + entrySize * pngs.length

  const header = new ArrayBuffer(headerSize)
  const headerView = new DataView(header)
  headerView.setUint16(0, 0, true) // reserved
  headerView.setUint16(2, 1, true) // type: icon
  headerView.setUint16(4, pngs.length, true)

  const entries = new ArrayBuffer(entrySize * pngs.length)
  const entriesView = new DataView(entries)
  let offset = dataOffset0
  pngs.forEach((p, i) => {
    const base = i * entrySize
    const dim = p.size >= 256 ? 0 : p.size
    entriesView.setUint8(base + 0, dim) // width
    entriesView.setUint8(base + 1, dim) // height
    entriesView.setUint8(base + 2, 0) // color count
    entriesView.setUint8(base + 3, 0) // reserved
    entriesView.setUint16(base + 4, 1, true) // planes
    entriesView.setUint16(base + 6, 32, true) // bit count
    entriesView.setUint32(base + 8, buffers[i].byteLength, true) // size of image data
    entriesView.setUint32(base + 12, offset, true) // offset of image data
    offset += buffers[i].byteLength
  })

  return new Blob([header, entries, ...buffers], { type: 'image/x-icon' })
}
