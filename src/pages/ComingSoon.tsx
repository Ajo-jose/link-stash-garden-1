import { useParams, Navigate } from 'react-router-dom'
import { moduleBySlug } from '@/lib/registry'
import { Card } from '@/components/ui/Card'

export default function ComingSoon() {
  const { slug } = useParams()
  const mod = slug ? moduleBySlug(slug) : undefined
  if (!mod) return <Navigate to="/" replace />

  return (
    <div className="animate-fade-in mx-auto max-w-lg text-center">
      <Card className="flex flex-col items-center gap-4 p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          <mod.icon className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-zinc-900 dark:text-white">{mod.name}</h1>
          <p className="mt-1.5 text-sm text-zinc-500 dark:text-zinc-400">{mod.description}</p>
        </div>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">Coming soon</span>
      </Card>
    </div>
  )
}
