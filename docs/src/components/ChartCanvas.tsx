import { useRef, useEffect, useState } from 'react'
import type { ChartConfig } from '../../../dist/index.js'
import { drawChart } from '../../../dist/index.js'

interface ChartCanvasProps {
  config: ChartConfig
  /** width/height are only used to derive the aspect ratio; the real pixel
   *  size is measured from the container so the canvas never overflows. */
  width?: number
  height?: number
  title?: string
  bare?: boolean
}

export default function ChartCanvas({ config, width = 400, height = 240, title, bare }: ChartCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const [error, setError] = useState<string | null>(null)

  const ratio = height / width
  const configKey = JSON.stringify(config)

  // Measure the container width and derive a proportional height.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const w = Math.floor(entries[0].contentRect.width)
      if (w > 0) setSize({ w, h: Math.round(w * ratio) })
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [ratio])

  // Draw once we know the real pixel size, passing it into the plugin so the
  // chart is rendered exactly to the container (no CSS scaling / overflow).
  useEffect(() => {
    if (!canvasRef.current || size.w === 0) return
    const render = async () => {
      try {
        setError(null)
        await drawChart(canvasRef.current!, { ...config, width: size.w, height: size.h })
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to render chart')
      }
    }
    render()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, size.h, configKey])

  const inner = (
    <div ref={containerRef} className="w-full">
      {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
      <canvas ref={canvasRef} style={{ width: size.w, height: size.h, display: 'block' }} />
    </div>
  )

  if (bare) return inner

  return (
    <div className="demo-card overflow-hidden">
      {title && <h3 className="mb-4">{title}</h3>}
      {inner}
    </div>
  )
}
