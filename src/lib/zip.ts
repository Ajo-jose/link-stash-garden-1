import JSZip from 'jszip'
import { downloadBlob } from './image'

export interface ZipEntry {
  path: string
  blob: Blob
}

export async function downloadAsZip(entries: ZipEntry[], zipName: string) {
  const zip = new JSZip()
  for (const entry of entries) {
    zip.file(entry.path, entry.blob)
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  downloadBlob(blob, zipName)
}
