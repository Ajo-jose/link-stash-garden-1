import { useMemo, useState } from 'react'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { downloadAsZip } from '@/lib/zip'
import { downloadBlob, stripExtension } from '@/lib/image'
import { notify } from '@/lib/toast'

const DATE_FORMATS = [
  { id: 'none', label: 'No date' },
  { id: 'iso', label: 'YYYY-MM-DD' },
  { id: 'compact', label: 'YYYYMMDD' },
]

function formatDate(id: string) {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  if (id === 'iso') return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
  if (id === 'compact') return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`
  return ''
}

function sanitize(name: string) {
  return name.replace(/[\\/:*?"<>|]/g, '-').replace(/\s+/g, '-').replace(/-+/g, '-')
}

function extOf(name: string) {
  const i = name.lastIndexOf('.')
  return i > 0 ? name.slice(i + 1) : ''
}

export default function FileNaming() {
  const [files, setFiles] = useState<File[]>([])
  const [pattern, setPattern] = useState('{project}-{type}-{seq}')
  const [project, setProject] = useState('acme')
  const [type, setType] = useState('social')
  const [dateFormat, setDateFormat] = useState('iso')
  const [startSeq, setStartSeq] = useState(1)
  const [padWidth, setPadWidth] = useState(2)

  const addFiles = (incoming: File[]) => setFiles((prev) => [...prev, ...incoming])

  const renamed = useMemo(() => {
    const date = formatDate(dateFormat)
    return files.map((file, i) => {
      const seq = String(startSeq + i).padStart(padWidth, '0')
      const ext = extOf(file.name)
      const base = pattern
        .replaceAll('{project}', project || 'project')
        .replaceAll('{type}', type || 'asset')
        .replaceAll('{date}', date)
        .replaceAll('{seq}', seq)
        .replaceAll('{original}', stripExtension(file.name))
      const name = sanitize(base.replace(/^-+|-+$/g, '').replace(/--+/g, '-')) || `file-${seq}`
      return { file, newName: ext ? `${name}.${ext}` : name }
    })
  }, [files, pattern, project, type, dateFormat, startSeq, padWidth])

  const handleExport = async () => {
    if (!renamed.length) return
    try {
      if (renamed.length === 1) {
        downloadBlob(renamed[0].file, renamed[0].newName)
      } else {
        await downloadAsZip(renamed.map((r) => ({ path: r.newName, blob: r.file })), 'renamed-files.zip')
      }
      notify.success('Export ready.')
    } catch {
      notify.error('Something went wrong while exporting.')
    }
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="File Naming Generator"
        description="Build a consistent naming pattern and batch-rename a set of files — bytes untouched, only the names change."
        actions={
          files.length > 0 ? (
            <Button onClick={handleExport} icon={<Download className="h-4 w-4" />}>
              {files.length > 1 ? `Export ZIP (${files.length})` : 'Export'}
            </Button>
          ) : undefined
        }
      />

      {files.length === 0 ? (
        <Dropzone onFiles={addFiles} anyFile label="Drop files to rename, or click to browse" hint="Any file type" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
          <div className="space-y-4">
            <div>
              <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Pattern</div>
              <input value={pattern} onChange={(e) => setPattern(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-900" />
              <p className="mt-1 text-[11px] text-zinc-400">Tokens: {'{project} {type} {date} {seq} {original}'}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Project</div>
                <input value={project} onChange={(e) => setProject(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
              </div>
              <div>
                <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Type</div>
                <input value={type} onChange={(e) => setType(e.target.value)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
              </div>
            </div>
            <div>
              <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Date format</div>
              <Select value={dateFormat} onChange={(e) => setDateFormat(e.target.value)}>
                {DATE_FORMATS.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Start #</div>
                <input type="number" value={startSeq} onChange={(e) => setStartSeq(Number(e.target.value) || 0)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
              </div>
              <div>
                <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Zero-pad width</div>
                <input type="number" min={1} max={6} value={padWidth} onChange={(e) => setPadWidth(Number(e.target.value) || 1)} className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900" />
              </div>
            </div>
            <label className="flex h-10 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-xs text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
              + Add more files
              <input type="file" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
            </label>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-sm">
              <thead className="bg-zinc-50 text-left text-xs uppercase tracking-wide text-zinc-400 dark:bg-zinc-900">
                <tr>
                  <th className="px-4 py-2 font-medium">Original</th>
                  <th className="px-4 py-2 font-medium">New name</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {renamed.map((r, i) => (
                  <tr key={i}>
                    <td className="truncate px-4 py-2 text-zinc-400">{r.file.name}</td>
                    <td className="truncate px-4 py-2 font-mono text-zinc-800 dark:text-zinc-100">{r.newName}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
