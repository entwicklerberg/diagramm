import type { ChartRenderer, NormalizedSeries } from '../types'
import { computePlotArea, resolveCartesianDomains, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels, xValuesToNumbers } from '../utils/xaxis'

export const drawArea: ChartRenderer = async ({ ctx, width, height }, config) => {
  const area = computePlotArea(width, height, config.axisTitles)
  const numericSeries = config.series.map((s) => ({ x: xValuesToNumbers(s.x), y: s.y }))
  const { xDomain, yDomain } = resolveCartesianDomains(numericSeries, config.viewRangeX)
  const yMin = Math.min(0, yDomain[0])
  const yMax = yDomain[1]

  const xScale = scaleLinear(xDomain, [area.left, area.left + area.width])
  const yScale = scaleLinear([yMin, yMax], [area.top + area.height, area.top])
  const baseline = yScale(Math.max(yMin, 0))

  ctx.save()
  ctx.beginPath()
  ctx.rect(area.left, area.top, area.width, area.height)
  ctx.clip()
  for (const series of config.series) {
    drawSeriesArea(ctx, xValuesToNumbers(series.x), series, xScale, yScale, baseline, config.lineWidth)
  }
  ctx.restore()

  const firstSeries = config.series[0]
  drawAxes(ctx, {
    area,
    xLabels: firstSeries ? xValuesToLabels(firstSeries.x) : [],
    xPositions: firstSeries ? xValuesToNumbers(firstSeries.x).map(xScale) : [],
    yDomain: [yMin, yMax],
    yToPixel: yScale,
    xTitle: config.axisTitles.x,
    yTitle: config.axisTitles.y,
    theme: config.theme
  })
}

/** Draws one series as a filled area (+ stroke). `xs` are already-resolved
 * numeric x positions, see drawSeriesLine for why this takes them as a
 * parameter instead of recomputing from `series.x`. */
export function drawSeriesArea(
  ctx: CanvasRenderingContext2D,
  xs: number[],
  series: NormalizedSeries,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  baseline: number,
  lineWidth: number
): void {
  if (xs.length === 0) return
  const color = series.colors[0] ?? '#3b82f6'
  const firstX = xs[0]!
  const lastX = xs[xs.length - 1]!

  ctx.save()
  ctx.beginPath()
  xs.forEach((x, i) => {
    const py = yScale(series.y[i]!)
    if (i === 0) ctx.moveTo(xScale(x), py)
    else ctx.lineTo(xScale(x), py)
  })
  ctx.lineTo(xScale(lastX), baseline)
  ctx.lineTo(xScale(firstX), baseline)
  ctx.closePath()
  ctx.globalAlpha = 0.25
  ctx.fillStyle = color
  ctx.fill()
  ctx.globalAlpha = 1

  ctx.beginPath()
  xs.forEach((x, i) => {
    const py = yScale(series.y[i]!)
    if (i === 0) ctx.moveTo(xScale(x), py)
    else ctx.lineTo(xScale(x), py)
  })
  ctx.lineWidth = lineWidth
  ctx.strokeStyle = color
  ctx.stroke()
  ctx.restore()
}
