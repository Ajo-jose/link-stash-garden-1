import { NavLink } from 'react-router-dom'
import { LayoutDashboard } from 'lucide-react'
import { modules, categories } from '@/lib/registry'
import { cn } from '@/lib/cn'

export function Sidebar() {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-zinc-200/70 bg-white/60 px-3 py-4 dark:border-zinc-800 dark:bg-zinc-950/40">
      <div className="flex items-center gap-2 px-2 pb-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-sm font-bold text-white">C</div>
        <span className="text-sm font-semibold text-zinc-900 dark:text-white">Creative Asset Toolkit</span>
      </div>

      <nav className="flex-1 space-y-4 overflow-y-auto pb-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            cn(
              'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors',
              isActive ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900' : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800',
            )
          }
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </NavLink>

        {categories.map((cat) => (
          <div key={cat}>
            <div className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-zinc-400">{cat}</div>
            <div className="space-y-0.5">
              {modules.filter((m) => m.category === cat).map((m) => (
                <NavLink
                  key={m.slug}
                  to={`/tools/${m.slug}`}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors',
                      isActive
                        ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800',
                    )
                  }
                >
                  <m.icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{m.name}</span>
                  {m.status === 'soon' && <span className="ml-auto shrink-0 text-[10px] text-zinc-400">Soon</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </aside>
  )
}
