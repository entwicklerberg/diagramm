import type { ChartConfig, ViewRange } from '../types'
import { drawChart } from '../drawChart'
import { normalizeConfig } from '../normalize'
import { computePlotArea, resolveCartesianDomains } from '../utils/scale'
import { xValuesToNumbers } from '../utils/xaxis'
import { panViewRange, zoomViewRange } from './viewRange'

export interface ZoomPanController {
  /** Removes all event listeners. Call when the canvas is no longer in use. */
  destroy(): void
  /** Returns the view to the full data range. */
  resetView(): Promise<void>
}

const WHEEL_ZOOM_IN_FACTOR = 0.85
const WHEEL_ZOOM_OUT_FACTOR = 1 / WHEEL_ZOOM_IN_FACTOR
const MIN_VISIBLE_POINTS = 2

/**
 * Adds mouse wheel zoom, drag-to-pan and double-click-to-reset to a chart
 * already drawn by drawChart. Only meaningful for charts with a numeric x
 * axis (line/area/scatter) - wiring it onto a bar or pie chart is harmless
 * but has no visible effect since those ignore `viewRange`.
 */
export function enableZoomPan(canvas: HTMLCanvasElement, config: ChartConfig): ZoomPanController {
  const normalized = normalizeConfig(config)
  const numericSeries = normalized.series.map((s) => ({ x: xValuesToNumbers(s.x), y: s.y }))
  const { xDomain: fullExtent } = resolveCartesianDomains(numericSeries)
  const minSpan = computeMinSpan(numericSeries, fullExtent)

  let current: ViewRange = config.viewRange?.x ?? fullExtent
  let dragging = false
  let dragStartPixelX = 0
  let dragStartRange: ViewRange = current
  let rafId: number | null = null

  function plotAreaNow() {
    return computePlotArea(normalized.width, normalized.height, normalized.axisTitles)
  }

  function pixelToData(pixelX: number, range: ViewRange): number {
    const area = plotAreaNow()
    const ratio = (pixelX - area.left) / (area.width || 1)
    return range[0] + ratio * (range[1] - range[0])
  }

  function scheduleRedraw(): void {
    if (rafId !== null) return
    rafId = requestAnimationFrame(() => {
      rafId = null
      void drawChart(canvas, { ...config, viewRange: { x: current } })
    })
  }

  function onWheel(event: WheelEvent): void {
    event.preventDefault()
    const rect = canvas.getBoundingClientRect()
    const anchor = pixelToData(event.clientX - rect.left, current)
    const factor = event.deltaY < 0 ? WHEEL_ZOOM_IN_FACTOR : WHEEL_ZOOM_OUT_FACTOR
    current = zoomViewRange(current, anchor, factor, fullExtent, minSpan)
    scheduleRedraw()
  }

  function onMouseDown(event: MouseEvent): void {
    dragging = true
    dragStartPixelX = event.clientX
    dragStartRange = current
  }

  function onMouseMove(event: MouseEvent): void {
    if (!dragging) return
    const area = plotAreaNow()
    const pixelDelta = event.clientX - dragStartPixelX
    const dataDelta = -(pixelDelta / (area.width || 1)) * (dragStartRange[1] - dragStartRange[0])
    current = panViewRange(dragStartRange, dataDelta, fullExtent)
    scheduleRedraw()
  }

  function onMouseUp(): void {
    dragging = false
  }

  function onDoubleClick(): void {
    current = fullExtent
    scheduleRedraw()
  }

  canvas.addEventListener('wheel', onWheel, { passive: false })
  canvas.addEventListener('mousedown', onMouseDown)
  window.addEventListener('mousemove', onMouseMove)
  window.addEventListener('mouseup', onMouseUp)
  canvas.addEventListener('dblclick', onDoubleClick)

  return {
    destroy() {
      if (rafId !== null) cancelAnimationFrame(rafId)
      dragging = false
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
      canvas.removeEventListener('dblclick', onDoubleClick)
    },
    async resetView() {
      current = fullExtent
      await drawChart(canvas, { ...config, viewRange: { x: current } })
    }
  }
}

/** Smallest gap between two distinct x values, so wheel-zoom can't shrink
 * the view past the point where the data stops being legible. */
function computeMinSpan(series: Array<{ x: number[] }>, fullExtent: ViewRange): number {
  const sorted = Array.from(new Set(series.flatMap((s) => s.x))).sort((a, b) => a - b)
  if (sorted.length < 2) return fullExtent[1] - fullExtent[0] || 1

  let minGap = Infinity
  for (let i = 1; i < sorted.length; i++) {
    minGap = Math.min(minGap, sorted[i]! - sorted[i - 1]!)
  }
  return minGap * MIN_VISIBLE_POINTS
}
