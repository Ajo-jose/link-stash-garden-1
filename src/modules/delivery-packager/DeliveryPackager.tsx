import { useState } from 'react'
import { Download, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { useImageBatch } from '@/lib/useImageBatch'
import { downloadAsZip } from '@/lib/zip'
import { notify } from '@/lib/toast'

const CATEGORIES = ['Logos', 'Social', 'Web', 'Print', 'Other']

function formatBytes(n: number) {
  if (n < 1024) return `${n} B`
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`
  return `${(n / (1024 * 1024)).toFixed(2)} MB`
}

export default function DeliveryPackager() {
  const { images, addFiles, removeImage } = useImageBatch()
  const [project, setProject] = useState('')
  const [client, setClient] = useState('')
  const [notes, setNotes] = useState('')
  const [categories, setCategories] = useState<Record<string, string>>({})
  const [exporting, setExporting] = useState(false)

  const categoryFor = (id: string) => categories[id] ?? 'Other'

  const buildGuideline = () => {
    const date = new Date().toLocaleDateString()
    const rows = images
      .map((img) => `| ${img.file.name} | ${categoryFor(img.id)} | ${img.width}×${img.height} | ${formatBytes(img.file.size)} |`)
      .join('\n')
    return `# Delivery — ${project || 'Untitled project'}\n\n` +
      `**Client:** ${client || '—'}\n**Delivered:** ${date}\n**Assets:** ${images.length}\n\n` +
      (notes ? `## Notes\n${notes}\n\n` : '') +
      `## Inventory\n\n| File | Category | Dimensions | Size |\n| --- | --- | --- | --- |\n${rows}\n`
  }

  const handleExport = async () => {
    if (!images.length) return
    setExporting(true)
    const toastId = notify.loading('Packaging delivery…')
    try {
      const entries: { path: string; blob: Blob }[] = images.map((img) => ({ path: `${categoryFor(img.id)}/${img.file.name}`, blob: img.file }))
      entries.push({ path: 'GUIDELINE.md', blob: new Blob([buildGuideline()], { type: 'text/markdown' }) })
      await downloadAsZip(entries, `${(project || 'delivery').replace(/\s+/g, '-').toLowerCase()}.zip`)
      notify.dismiss(toastId)
      notify.success('Package ready.')
    } catch {
      notify.dismiss(toastId)
      notify.error('Something went wrong while packaging.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Delivery Packager"
        description="Organize final assets into category folders with an inventory and notes, ready to send to a client."
        actions={
          images.length > 0 ? (
            <Button onClick={handleExport} disabled={exporting} icon={<Download className="h-4 w-4" />}>
              {exporting ? 'Packaging…' : `Export ZIP (${images.length})`}
            </Button>
          ) : undefined
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <input value={project} onChange={(e) => setProject(e.target.value)} placeholder="Project name" className="h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
        <input value={client} onChange={(e) => setClient(e.target.value)} placeholder="Client name" className="h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
        <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes (optional)" className="h-9 rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
      </div>

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop final assets to package, or click to browse" />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm">
            <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-400 dark:bg-zinc-900">
              <tr>
                <th className="px-4 py-2 font-medium">File</th>
                <th className="px-4 py-2 font-medium">Dimensions</th>
                <th className="px-4 py-2 font-medium">Size</th>
                <th className="px-4 py-2 font-medium">Category</th>
                <th className="px-4 py-2" />
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
              {images.map((img) => (
                <tr key={img.id}>
                  <td className="flex items-center gap-2 px-4 py-2 text-zinc-700 dark:text-zinc-200">
                    <img src={img.url} alt="" className="h-8 w-8 rounded object-cover" />
                    <span className="truncate">{img.file.name}</span>
                  </td>
                  <td className="px-4 py-2 text-zinc-400">{img.width}×{img.height}</td>
                  <td className="px-4 py-2 text-zinc-400">{formatBytes(img.file.size)}</td>
                  <td className="px-4 py-2">
                    <Select
                      className="h-8 w-32"
                      value={categoryFor(img.id)}
                      onChange={(e) => setCategories((prev) => ({ ...prev, [img.id]: e.target.value }))}
                    >
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </Select>
                  </td>
                  <td className="px-4 py-2 text-right">
                    <button onClick={() => removeImage(img.id)} className="text-xs text-zinc-400 hover:text-red-500">Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <label className="flex h-10 cursor-pointer items-center justify-center gap-1.5 border-t border-zinc-100 text-xs text-zinc-400 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
            <Plus className="h-3.5 w-3.5" /> Add more files
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
          </label>
        </div>
      )}
    </div>
  )
}
