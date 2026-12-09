import type { ChartConfig, NormalizedConfig, NormalizedSeries, SeriesInput } from './types'
import { resolveSeriesColors } from './utils/colors'
import { resolveTheme } from './theme'

const DEFAULT_WIDTH = 600
const DEFAULT_HEIGHT = 400
const DEFAULT_POINT_RADIUS = 3
const DEFAULT_LINE_WIDTH = 2

export function normalizeConfig(config: ChartConfig): NormalizedConfig {
  const type = config.type ?? 'line'
  const rawSeries = resolveSeriesInputs(config)
  const theme = resolveTheme(config.theme, config.background)

  const series: NormalizedSeries[] = rawSeries.map((s, index) => ({
    x: s.x,
    y: s.y,
    label: s.label ?? `Series ${index + 1}`,
    colors: resolveSeriesColors(s.color, s.y.length, index, theme.palette),
    type: s.type ?? type
  }))

  const seriesTypes = new Set(series.map((s) => s.type))
  if (seriesTypes.has('pie') && seriesTypes.size > 1) {
    throw new Error("diagramm: 'pie' cannot be combined with other chart types in the same chart")
  }

  return {
    type,
    series,
    width: config.width ?? DEFAULT_WIDTH,
    height: config.height ?? DEFAULT_HEIGHT,
    background: theme.background,
    theme,
    axisTitles: {
      x: config.axisTitles?.x ?? '',
      y: config.axisTitles?.y ?? ''
    },
    pointRadius: config.point?.radius ?? DEFAULT_POINT_RADIUS,
    lineWidth: config.line?.width ?? DEFAULT_LINE_WIDTH,
    viewRangeX: config.viewRange?.x
  }
}

function resolveSeriesInputs(config: ChartConfig): SeriesInput[] {
  const list = config.series && config.series.length > 0
    ? config.series
    : config.x && config.y
      ? [{ x: config.x, y: config.y, label: config.label, color: config.color }]
      : null

  if (!list) {
    throw new Error('diagramm: provide either {x, y} or a non-empty `series` array')
  }

  list.forEach((s, index) => {
    if (s.x.length !== s.y.length) {
      throw new Error(`diagramm: series ${index} has mismatched x/y lengths (${s.x.length} vs ${s.y.length})`)
    }
  })

  return list
}
