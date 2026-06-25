import type { ChartRenderer, NormalizedSeries } from '../types'
import { computePlotArea, numericExtent, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels, xValuesToNumbers } from '../utils/xaxis'

export const drawLine: ChartRenderer = async ({ ctx, width, height }, config) => {
  const area = computePlotArea(width, height, config.axisTitles)
  const allX = config.series.flatMap((s) => xValuesToNumbers(s.x))
  const allY = config.series.flatMap((s) => s.y)
  const [xMin, xMax] = numericExtent(allX)
  const [yMin, yMax] = numericExtent(allY)

  const xScale = scaleLinear([xMin, xMax], [area.left, area.left + area.width])
  const yScale = scaleLinear([yMin, yMax], [area.top + area.height, area.top])

  for (const series of config.series) {
    drawSeriesLine(ctx, series, xScale, yScale, config.lineWidth, config.pointRadius)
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

function drawSeriesLine(
  ctx: CanvasRenderingContext2D,
  series: NormalizedSeries,
  xScale: (v: number) => number,
  yScale: (v: number) => number,
  lineWidth: number,
  pointRadius: number
): void {
  const xs = xValuesToNumbers(series.x)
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
