export type ChartType = 'line' | 'area' | 'bar' | 'scatter' | 'pie'

/** Every chart type except pie - the ones that can be combined in one chart. */
export type CartesianChartType = Exclude<ChartType, 'pie'>

export type DataValue = number | string

/** Every color the chart is painted with. Set any of them through
 * `ChartConfig.theme` (per chart) or `setDefaultTheme` (for the whole app);
 * anything left out keeps the built-in light defaults. */
export interface ChartTheme {
  /** Canvas fill behind the plot area. */
  background: string
  /** Legend labels and axis titles. */
  text: string
  /** Axis tick labels (numbers and category names). */
  tickText: string
  /** Axis lines and tick marks. */
  axis: string
  /** Colors for series that have no explicit `color`, used by series index. */
  palette: string[]
}

/** A numeric window into one axis. min/max are in data space, not pixels. */
export type ViewRange = [number, number]

/** One series as supplied by the caller. `color` is either a single color
 * applied to the whole series, or one color per point/sector. `type`
 * overrides the chart-level type, so different series can render as
 * different chart types in the same chart (e.g. bars + a line overlay). */
export interface SeriesInput {
  x: DataValue[]
  y: number[]
  label?: string
  color?: string | string[]
  type?: ChartType
}

/** Public config accepted by drawChart(). Top-level x/y/color/label is
 * shorthand for a single-entry `series`. */
export interface ChartConfig {
  type?: ChartType
  x?: DataValue[]
  y?: number[]
  label?: string
  color?: string | string[]
  series?: SeriesInput[]
  width?: number
  height?: number
  /** Canvas background. Shorthand for `theme.background`; wins over it. */
  background?: string
  /** Colors of the chart. Overrides the global default theme field by field. */
  theme?: Partial<ChartTheme>
  axisTitles?: {
    x?: string
    y?: string
  }
  point?: {
    radius?: number
  }
  line?: {
    width?: number
  }
  /** Window into the x domain. Renderers use this instead of the full data
   * extent when present; y auto-fits to whatever falls inside it. */
  viewRange?: {
    x?: ViewRange
  }
}

/** Series after normalization: colors is always resolved to one entry
 * per data point (never empty, never a bare string), and type is always
 * resolved (falls back to the chart-level type, then 'line'). */
export interface NormalizedSeries {
  x: DataValue[]
  y: number[]
  label: string
  colors: string[]
  type: ChartType
}

export interface NormalizedConfig {
  type: ChartType
  series: NormalizedSeries[]
  width: number
  height: number
  background: string
  theme: ChartTheme
  axisTitles: { x: string; y: string }
  pointRadius: number
  lineWidth: number
  viewRangeX?: ViewRange
}

export interface RenderContext {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
}

export type ChartRenderer = (renderCtx: RenderContext, config: NormalizedConfig) => Promise<void>
