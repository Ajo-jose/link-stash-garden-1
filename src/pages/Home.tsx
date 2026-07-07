import { Link } from 'react-router-dom'
import { modules, categories } from '@/lib/registry'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

export default function Home() {
  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white">Creative Asset Toolkit</h1>
        <p className="mt-1.5 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
          Process, optimize, organize and export creative assets — right in the browser, no Photoshop required.
        </p>
      </div>

      {categories.map((cat) => (
        <div key={cat} className="mb-8">
          <h2 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">{cat}</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {modules.filter((m) => m.category === cat).map((m) => (
              <Link key={m.slug} to={`/tools/${m.slug}`}>
                <Card className="group flex h-full flex-col gap-3 p-4 transition-all hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <m.icon className="h-[18px] w-[18px]" />
                    </div>
                    {m.status === 'soon' && (
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className={cn('text-sm font-semibold text-zinc-900 dark:text-white')}>{m.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{m.description}</p>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
