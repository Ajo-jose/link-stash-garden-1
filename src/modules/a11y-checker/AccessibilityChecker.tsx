import { useMemo, useState } from 'react'
import { Check, X } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { contrastRatio, suggestFix } from './contrast'

const CHECKS = [
  { key: 'aaLarge', label: 'AA · Large text', target: 3 },
  { key: 'aaNormal', label: 'AA · Normal text', target: 4.5 },
  { key: 'aaaLarge', label: 'AAA · Large text', target: 4.5 },
  { key: 'aaaNormal', label: 'AAA · Normal text', target: 7 },
] as const

export default function AccessibilityChecker() {
  const [fg, setFg] = useState('#6b7280')
  const [bg, setBg] = useState('#ffffff')

  const ratio = useMemo(() => contrastRatio(fg, bg), [fg, bg])
  const suggestion = useMemo(() => (ratio < 4.5 ? suggestFix(fg, bg, 4.5) : null), [fg, bg, ratio])

  return (
    <div className="animate-fade-in">
      <PageHeader title="Accessibility Checker" description="Check WCAG contrast between a foreground and background color, with a one-click fix." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="flex flex-col items-center justify-center gap-6 p-10" style={{ background: bg }}>
          <div style={{ color: fg }} className="text-center">
            <p className="text-4xl font-bold">Aa</p>
            <p className="mt-2 text-lg">The quick brown fox jumps over the lazy dog.</p>
            <p className="text-sm opacity-80">Normal-weight body text at typical size.</p>
          </div>
          <p className="text-6xl font-bold tabular-nums" style={{ color: fg }}>{ratio.toFixed(2)}<span className="text-2xl">:1</span></p>
        </Card>

        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <span className="w-24 text-sm text-zinc-600 dark:text-zinc-400">Foreground</span>
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            <input value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-900" />
          </div>
          <div className="flex items-center gap-3">
            <span className="w-24 text-sm text-zinc-600 dark:text-zinc-400">Background</span>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            <input value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 flex-1 rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-900" />
          </div>

          <div className="space-y-1.5">
            {CHECKS.map((c) => {
              const pass = ratio >= c.target
              return (
                <div key={c.key} className="flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800">
                  <span className="text-zinc-600 dark:text-zinc-300">{c.label}</span>
                  <span className={`flex items-center gap-1 font-medium ${pass ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500'}`}>
                    {pass ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                    {pass ? 'Pass' : 'Fail'}
                  </span>
                </div>
              )
            })}
          </div>

          {suggestion && (
            <Card className="flex items-center justify-between gap-3 p-3">
              <div className="flex items-center gap-2 text-sm">
                <span className="h-6 w-6 rounded-full border border-zinc-200 dark:border-zinc-700" style={{ background: suggestion }} />
                <span className="text-zinc-600 dark:text-zinc-300">Try <span className="font-mono">{suggestion}</span> for AA</span>
              </div>
              <Button size="sm" variant="secondary" onClick={() => setFg(suggestion)}>Use this</Button>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
