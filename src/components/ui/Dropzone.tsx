import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { UploadCloud } from 'lucide-react'
import { cn } from '@/lib/cn'

interface DropzoneProps {
  onFiles: (files: File[]) => void
  multiple?: boolean
  label?: string
  hint?: string
  className?: string
  accept?: Record<string, string[]>
  anyFile?: boolean
}

export function Dropzone({
  onFiles,
  multiple = true,
  label = 'Drop images here, or click to browse',
  hint = 'PNG, JPEG, WebP — up to 25 files',
  className,
  accept = { 'image/*': [] },
  anyFile = false,
}: DropzoneProps) {
  const onDrop = useCallback((accepted: File[]) => {
    if (accepted.length) onFiles(accepted)
  }, [onFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, multiple, accept: anyFile ? undefined : accept })

  return (
    <div
      {...getRootProps()}
      className={cn(
        'group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-colors',
        isDragActive
          ? 'border-accent bg-accent/5'
          : 'border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:border-zinc-700 dark:hover:bg-zinc-900/50',
        className,
      )}
    >
      <input {...getInputProps()} />
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition-colors group-hover:bg-accent/10 group-hover:text-accent dark:bg-zinc-800 dark:text-zinc-400">
        <UploadCloud className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-200">{label}</p>
        <p className="mt-0.5 text-xs text-zinc-400">{hint}</p>
      </div>
    </div>
  )
}
