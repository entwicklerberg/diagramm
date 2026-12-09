import type { CartesianChartType, NormalizedConfig, NormalizedSeries, RenderContext, ViewRange } from './types'
import { computePlotArea, resolveCartesianDomains, scaleBand, scaleLinear } from './utils/scale'
import { drawAxes } from './utils/axes'
import { xValuesToLabels, xValuesToNumbers } from './utils/xaxis'
import { drawSeriesLine } from './charts/line'
import { drawSeriesArea } from './charts/area'
import { drawSeriesBars } from './charts/bar'
import { drawSeriesScatter } from './charts/scatter'

export function groupSeriesByType(series: NormalizedSeries[]): Record<CartesianChartType, NormalizedSeries[]> {
  const groups: Record<CartesianChartType, NormalizedSeries[]> = { line: [], area: [], bar: [], scatter: [] }
  for (const s of series) {
    if (s.type === 'pie') continue
    groups[s.type].push(s)
  }
  return groups
}

/**
 * Renders a chart whose series specify more than one chart type (e.g. bars
 * with a line overlay). Unlike the single-type renderers, the plot area,
 * domains and scales are computed once across every series regardless of
 * type, so everything overlays on the same shared axes. If any series is a
 * bar, every series is positioned by category index (matching how bar
 * charts already work standalone) instead of by raw numeric x value.
 */
export async function renderCombo(renderCtx: RenderContext, config: NormalizedConfig): Promise<void> {
  const { ctx, width, height } = renderCtx
  const area = computePlotArea(width, height, config.axisTitles)
  const groups = groupSeriesByType(config.series)
  const hasBar = groups.bar.length > 0
  const includeZeroBaseline = hasBar || groups.area.length > 0

  const numericSeries = config.series.map((s) => ({ x: xValuesToNumbers(s.x), y: s.y }))
  const { xDomain, yDomain: rawYDomain } = resolveCartesianDomains(numericSeries, config.viewRangeX)
  const yDomain: ViewRange = [includeZeroBaseline ? Math.min(0, rawYDomain[0]) : rawYDomain[0], rawYDomain[1]]

  const categoryCount = Math.max(0, ...config.series.map((s) => s.y.length))
  const band = scaleBand(categoryCount, [area.left, area.left + area.width])
  const positionX = hasBar
    ? (i: number) => band.position(i) + band.bandwidth / 2
    : scaleLinear(xDomain, [area.left, area.left + area.width])
  const xsFor = (series: NormalizedSeries): number[] =>
    hasBar ? series.y.map((_, i) => i) : xValuesToNumbers(series.x)

  const yScale = scaleLinear(yDomain, [area.top + area.height, area.top])
  const zeroY = yScale(0)

  ctx.save()
  ctx.beginPath()
  ctx.rect(area.left, area.top, area.width, area.height)
  ctx.clip()

  if (hasBar) {
    drawSeriesBars(ctx, groups.bar, band, yScale, zeroY)
  }
  for (const series of groups.area) {
    drawSeriesArea(ctx, xsFor(series), series, positionX, yScale, zeroY, config.lineWidth)
  }
  for (const series of groups.line) {
    drawSeriesLine(ctx, xsFor(series), series, positionX, yScale, config.lineWidth, config.pointRadius)
  }
  for (const series of groups.scatter) {
    drawSeriesScatter(ctx, xsFor(series), series, positionX, yScale, config.pointRadius)
  }
  ctx.restore()

  const firstSeries = config.series[0]
  drawAxes(ctx, {
    area,
    xLabels: firstSeries ? xValuesToLabels(firstSeries.x) : [],
    xPositions: firstSeries ? xsFor(firstSeries).map(positionX) : [],
    yDomain,
    yToPixel: yScale,
    xTitle: config.axisTitles.x,
    yTitle: config.axisTitles.y,
    theme: config.theme
  })
}
