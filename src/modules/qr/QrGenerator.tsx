import { useEffect, useRef, useState } from 'react'
import QRCodeStyling, { type DotType } from 'qr-code-styling'
import { Download } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'

const DOT_TYPES: DotType[] = ['square', 'dots', 'rounded', 'classy', 'classy-rounded', 'extra-rounded']

export default function QrGenerator() {
  const [data, setData] = useState('https://example.com')
  const [dotType, setDotType] = useState<DotType>('rounded')
  const [color, setColor] = useState('#18181b')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [logo, setLogo] = useState<string | null>(null)
  const [size, setSize] = useState(320)
  const containerRef = useRef<HTMLDivElement>(null)
  const qrRef = useRef<QRCodeStyling | null>(null)

  useEffect(() => {
    qrRef.current = new QRCodeStyling({
      width: size,
      height: size,
      data: data || ' ',
      image: logo ?? undefined,
      dotsOptions: { color, type: dotType },
      backgroundOptions: { color: bgColor },
      imageOptions: { crossOrigin: 'anonymous', margin: 8 },
      cornersSquareOptions: { color, type: 'extra-rounded' },
    })
    if (containerRef.current) {
      containerRef.current.innerHTML = ''
      qrRef.current.append(containerRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    qrRef.current?.update({
      width: size,
      height: size,
      data: data || ' ',
      image: logo ?? undefined,
      dotsOptions: { color, type: dotType },
      backgroundOptions: { color: bgColor },
      cornersSquareOptions: { color, type: 'extra-rounded' },
    })
  }, [data, dotType, color, bgColor, logo, size])

  const onLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => setLogo(reader.result as string)
    reader.readAsDataURL(file)
  }

  const download = (extension: 'png' | 'svg') => {
    qrRef.current?.download({ name: 'qr-code', extension })
  }

  return (
    <div className="animate-fade-in">
      <PageHeader title="QR Generator" description="Create a styled QR code with custom colors and an optional center logo." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <Card className="flex items-center justify-center p-10">
          <div ref={containerRef} />
        </Card>

        <div className="space-y-5">
          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Content (URL or text)</div>
            <input
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white px-2.5 text-sm dark:border-zinc-800 dark:bg-zinc-900"
            />
          </div>

          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Dot style</div>
            <Select value={dotType} onChange={(e) => setDotType(e.target.value as DotType)}>
              {DOT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">Foreground</span>
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-zinc-600 dark:text-zinc-400">Background</span>
              <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="h-8 w-12 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800" />
            </div>
          </div>

          <Slider label="Size" min={160} max={600} step={10} value={size} onChange={setSize} formatValue={(v) => `${v}px`} />

          <div>
            <div className="mb-1.5 text-sm text-zinc-600 dark:text-zinc-400">Logo (optional)</div>
            <div className="flex items-center gap-2">
              <input type="file" accept="image/*" onChange={onLogoFile} className="text-xs" />
              {logo && <button onClick={() => setLogo(null)} className="text-xs text-accent hover:underline">Remove</button>}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <Button className="flex-1" onClick={() => download('png')} icon={<Download className="h-4 w-4" />}>PNG</Button>
            <Button className="flex-1" variant="secondary" onClick={() => download('svg')} icon={<Download className="h-4 w-4" />}>SVG</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
