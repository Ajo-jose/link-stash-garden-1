import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { CommandPalette } from './CommandPalette'
import { useThemeStore } from '@/store/theme'
import { X } from 'lucide-react'

export function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const { theme } = useThemeStore()

  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileNavOpen(false)} />
          <div className="relative z-10 h-full w-64 bg-white shadow-xl dark:bg-zinc-950">
            <button
              onClick={() => setMobileNavOpen(false)}
              className="absolute right-2 top-2 rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <X className="h-4 w-4" />
            </button>
            <Sidebar />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>

      <CommandPalette />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: theme === 'dark'
            ? { background: '#18181b', color: '#f4f4f5', border: '1px solid #27272a' }
            : { background: '#fff', color: '#18181b', border: '1px solid #e4e4e7' },
        }}
      />
    </div>
  )
}
