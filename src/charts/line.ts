import type { ChartRenderer, NormalizedSeries } from '../types'
import { computePlotArea, resolveCartesianDomains, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels, xValuesToNumbers } from '../utils/xaxis'

export const drawLine: ChartRenderer = async ({ ctx, width, height }, config) => {
  const area = computePlotArea(width, height, config.axisTitles)
  const numericSeries = config.series.map((s) => ({ x: xValuesToNumbers(s.x), y: s.y }))
  const { xDomain, yDomain } = resolveCartesianDomains(numericSeries, config.viewRangeX)

  const xScale = scaleLinear(xDomain, [area.left, area.left + area.width])
  const yScale = scaleLinear(yDomain, [area.top + area.height, area.top])

  ctx.save()
  ctx.beginPath()
  ctx.rect(area.left, area.top, area.width, area.height)
  ctx.clip()
  for (const series of config.series) {
    drawSeriesLine(ctx, xValuesToNumbers(series.x), series, xScale, yScale, config.lineWidth, config.pointRadius)
  }
  ctx.restore()

  const firstSeries = config.series[0]
  drawAxes(ctx, {
    area,
    xLabels: firstSeries ? xValuesToLabels(firstSeries.x) : [],
    xPositions: firstSeries ? xValuesToNumbers(firstSeries.x).map(xScale) : [],
    yDomain,
    yToPixel: yScale,
    xTitle: config.axisTitles.x,
    yTitle: config.axisTitles.y,
    theme: config.theme
  })
}

/** Draws one series as a line (+ points). `xs` are already-resolved numeric
 * x positions - either real values or category indices - so this can be
 * reused by the combo renderer, which may want band-aligned positions
 * instead of `xValuesToNumbers(series.x)`. */
export function drawSeriesLine(
  ctx: CanvasRenderingContext2D,
  xs: number[],
  series: NormalizedSeries,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  lineWidth: number,
  pointRadius: number
): void {
  if (xs.length === 0) return

  ctx.save()
  ctx.lineWidth = lineWidth
  ctx.strokeStyle = series.colors[0] ?? '#3b82f6'
  ctx.beginPath()
  xs.forEach((x, i) => {
    const px = xScale(x)
    const py = yScale(series.y[i]!)
    if (i === 0) ctx.moveTo(px, py)
    else ctx.lineTo(px, py)
  })
  ctx.stroke()

  if (pointRadius > 0) {
    xs.forEach((x, i) => {
      ctx.beginPath()
      ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
      ctx.arc(xScale(x), yScale(series.y[i]!), pointRadius, 0, Math.PI * 2)
      ctx.fill()
    })
  }
  ctx.restore()
}
