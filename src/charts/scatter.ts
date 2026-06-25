import type { ChartRenderer } from '../types'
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
    const xs = xValuesToNumbers(series.x)
    xs.forEach((x, i) => {
      ctx.beginPath()
      ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
      ctx.arc(xScale(x), yScale(series.y[i]!), config.pointRadius, 0, Math.PI * 2)
      ctx.fill()
    })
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
    yTitle: config.axisTitles.y
  })
}
