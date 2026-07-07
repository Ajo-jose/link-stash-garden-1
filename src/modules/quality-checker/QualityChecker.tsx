import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Dropzone } from '@/components/ui/Dropzone'
import { Card } from '@/components/ui/Card'
import { ImageStrip } from '@/components/ui/ImageStrip'
import { useImageBatch } from '@/lib/useImageBatch'
import { analyzeQuality, type QualityReport } from './analyzeQuality'

function scoreColor(score: number) {
  if (score >= 70) return 'text-emerald-600 dark:text-emerald-400'
  if (score >= 40) return 'text-amber-600 dark:text-amber-400'
  return 'text-red-500'
}

function barColor(score: number) {
  if (score >= 70) return 'bg-emerald-500'
  if (score >= 40) return 'bg-amber-500'
  return 'bg-red-500'
}

function Row({ label, score, detail }: { label: string; score: number; detail: string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-zinc-600 dark:text-zinc-300">{label}</span>
        <span className={`font-medium ${scoreColor(score)}`}>{detail}</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
        <div className={`h-full rounded-full ${barColor(score)}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

export default function QualityChecker() {
  const { images, active, activeId, setActiveId, addFiles, removeImage } = useImageBatch()
  const [report, setReport] = useState<QualityReport | null>(null)

  useEffect(() => {
    if (!active) { setReport(null); return }
    setReport(analyzeQuality(active.img))
  }, [active])

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Image Quality Checker"
        description="Deterministic checks for blur, exposure, resolution and composition — computed locally with classic image-processing math, not a model."
      />

      {images.length === 0 ? (
        <Dropzone onFiles={addFiles} label="Drop images to analyze, or click to browse" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            {active && <img src={active.url} alt={active.file.name} className="max-h-[420px] w-full rounded-2xl bg-zinc-100 object-contain dark:bg-zinc-900" />}
            <div className="mt-3 flex items-center gap-2 overflow-x-auto">
              <ImageStrip images={images} activeId={activeId ?? undefined} onSelect={setActiveId} onRemove={removeImage} />
              <label className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-zinc-200 text-zinc-400 hover:border-zinc-300 dark:border-zinc-700">
                +
                <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && addFiles(Array.from(e.target.files))} />
              </label>
            </div>
          </div>

          {report && (
            <Card className="space-y-5 p-5">
              <div className="text-center">
                <p className={`text-4xl font-bold ${scoreColor(report.overall)}`}>{report.overall}</p>
                <p className="text-xs uppercase tracking-wide text-zinc-400">Overall score</p>
              </div>
              <Row label="Sharpness" score={report.blur.score} detail={report.blur.label} />
              <Row label="Exposure" score={report.exposure.score} detail={report.exposure.label} />
              <Row label="Resolution" score={report.resolution.score} detail={`${report.resolution.width}×${report.resolution.height}`} />
              <Row label="Composition" score={report.composition.score} detail={report.composition.label} />
            </Card>
          )}
        </div>
      )}
    </div>
  )
}
