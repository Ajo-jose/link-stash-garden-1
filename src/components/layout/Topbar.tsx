import { Moon, Sun, Search, Menu } from 'lucide-react'
import { useThemeStore } from '@/store/theme'
import { Button } from '@/components/ui/Button'

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  const { theme, toggle } = useThemeStore()

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-zinc-200/70 bg-white/60 px-4 backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-950/40">
      <div className="flex items-center gap-3">
        <button onClick={onMenu} className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 md:hidden">
          <Menu className="h-5 w-5" />
        </button>
        <button
          onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
          className="hidden items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-400 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 sm:flex"
        >
          <Search className="h-3.5 w-3.5" />
          Search tools…
          <kbd className="ml-6 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] text-zinc-400 dark:border-zinc-700 dark:bg-zinc-800">⌘K</kbd>
        </button>
      </div>
      <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
        {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </Button>
    </header>
  )
}
