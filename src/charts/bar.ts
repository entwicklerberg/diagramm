import type { ChartRenderer, NormalizedSeries } from '../types'
import { type BandScale, computePlotArea, numericExtent, scaleBand, scaleLinear } from '../utils/scale'
import { drawAxes } from '../utils/axes'
import { xValuesToLabels } from '../utils/xaxis'

export const drawBar: ChartRenderer = async ({ ctx, width, height }, config) => {
  const area = computePlotArea(width, height, config.axisTitles)
  const categoryCount = Math.max(0, ...config.series.map((s) => s.y.length))
  const allY = config.series.flatMap((s) => s.y)
  const [yMinRaw, yMax] = numericExtent(allY)
  const yMin = Math.min(0, yMinRaw)

  const band = scaleBand(categoryCount, [area.left, area.left + area.width])
  const yScale = scaleLinear([yMin, yMax], [area.top + area.height, area.top])
  const zeroY = yScale(0)

  drawSeriesBars(ctx, config.series, band, yScale, zeroY)

  const labelSeries = config.series[0]
  drawAxes(ctx, {
    area,
    xLabels: labelSeries ? xValuesToLabels(labelSeries.x) : [],
    xPositions: Array.from({ length: categoryCount }, (_, i) => band.position(i) + band.bandwidth / 2),
    yDomain: [yMin, yMax],
    yToPixel: yScale,
    xTitle: config.axisTitles.x,
    yTitle: config.axisTitles.y,
    theme: config.theme
  })
}

/** Draws a group of bar series side by side within each category band.
 * `barSeries` should be only the bar-type series of a chart - the combo
 * renderer passes just its bar subset so grouping width only accounts for
 * actual bars, not any line/scatter series sharing the same chart. */
export function drawSeriesBars(
  ctx: CanvasRenderingContext2D,
  barSeries: NormalizedSeries[],
  band: BandScale,
  yScale: (v: number) => number,
  zeroY: number
): void {
  const seriesCount = barSeries.length || 1
  const barWidth = band.bandwidth / seriesCount

  barSeries.forEach((series, seriesIndex) => {
    series.y.forEach((value, i) => {
      const barX = band.position(i) + barWidth * seriesIndex
      const barY = yScale(value)
      const top = Math.min(barY, zeroY)
      const barHeight = Math.max(1, Math.abs(barY - zeroY))
      ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
      ctx.fillRect(barX, top, Math.max(1, barWidth * 0.9), barHeight)
    })
  })
}
