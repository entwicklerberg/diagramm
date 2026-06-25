import type { ChartRenderer } from '../types'
import { computePlotArea, numericExtent, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels, xValuesToNumbers } from '../utils/xaxis'

export const drawScatter: ChartRenderer = async ({ ctx, width, height }, config) => {
  const area = computePlotArea(width, height, config.axisTitles)
  const allX = config.series.flatMap((s) => xValuesToNumbers(s.x))
  const allY = config.series.flatMap((s) => s.y)
  const [xMin, xMax] = numericExtent(allX)
  const [yMin, yMax] = numericExtent(allY)

  const xScale = scaleLinear([xMin, xMax], [area.left, area.left + area.width])
  const yScale = scaleLinear([yMin, yMax], [area.top + area.height, area.top])

  for (const series of config.series) {
    const xs = xValuesToNumbers(series.x)
    xs.forEach((x, i) => {
      ctx.beginPath()
      ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
      ctx.arc(xScale(x), yScale(series.y[i]!), config.pointRadius, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  const firstSeries = config.series[0]
  drawAxes(ctx, {
    area,
    xLabels: firstSeries ? xValuesToLabels(firstSeries.x) : [],
    xPositions: firstSeries ? xValuesToNumbers(firstSeries.x).map(xScale) : [],
    yDomain: [yMin, yMax],
    yToPixel: yScale,
    xTitle: config.axisTitles.x,
    yTitle: config.axisTitles.y
  })
}
