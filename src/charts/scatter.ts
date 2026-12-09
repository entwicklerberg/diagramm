import type { ChartRenderer, NormalizedSeries } from '../types'
import { computePlotArea, resolveCartesianDomains, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels, xValuesToNumbers } from '../utils/xaxis'

export const drawScatter: ChartRenderer = async ({ ctx, width, height }, config) => {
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
    drawSeriesScatter(ctx, xValuesToNumbers(series.x), series, xScale, yScale, config.pointRadius)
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

/** Draws one series as points. `xs` are already-resolved numeric x
 * positions, see drawSeriesLine for why this takes them as a parameter. */
export function drawSeriesScatter(
  ctx: CanvasRenderingContext2D,
  xs: number[],
  series: NormalizedSeries,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  pointRadius: number
): void {
  xs.forEach((x, i) => {
    ctx.beginPath()
    ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
    ctx.arc(xScale(x), yScale(series.y[i]!), pointRadius, 0, Math.PI * 2)
    ctx.fill()
  })
}
