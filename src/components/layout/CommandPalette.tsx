import { useEffect, useState } from 'react'
import { Command } from 'cmdk'
import { useNavigate } from 'react-router-dom'
import { Search, Home } from 'lucide-react'
import { modules } from '@/lib/registry'

export function CommandPalette() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  if (!open) return null

  const go = (path: string) => {
    navigate(path)
    setOpen(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[15vh]" onClick={() => setOpen(false)}>
      <div onClick={(e) => e.stopPropagation()} className="w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900">
        <Command label="Command menu" className="flex flex-col">
          <div className="flex items-center gap-2 border-b border-zinc-100 px-4 dark:border-zinc-800">
            <Search className="h-4 w-4 text-zinc-400" />
            <Command.Input
              autoFocus
              placeholder="Jump to a tool…"
              className="h-12 w-full bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-400 dark:text-zinc-100"
            />
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="px-3 py-6 text-center text-sm text-zinc-400">No matching tool.</Command.Empty>
            <Command.Item
              onSelect={() => go('/')}
              className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-700 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-800"
            >
              <Home className="h-4 w-4 text-zinc-400" /> Dashboard
            </Command.Item>
            {modules.map((m) => (
              <Command.Item
                key={m.slug}
                value={m.name}
                onSelect={() => go(`/tools/${m.slug}`)}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-zinc-700 aria-selected:bg-zinc-100 dark:text-zinc-200 dark:aria-selected:bg-zinc-800"
              >
                <m.icon className="h-4 w-4 text-zinc-400" />
                {m.name}
                {m.status === 'soon' && <span className="ml-auto text-xs text-zinc-400">Soon</span>}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </div>
    </div>
  )
}
