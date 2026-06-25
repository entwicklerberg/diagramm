export type ChartType = 'line' | 'area' | 'bar' | 'scatter' | 'pie'

export type DataValue = number | string

/** One series as supplied by the caller. `color` is either a single color
 * applied to the whole series, or one color per point/sector. */
export interface SeriesInput {
  x: DataValue[]
  y: number[]
  label?: string
  color?: string | string[]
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
  background?: string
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
}

/** Series after normalization: colors is always resolved to one entry
 * per data point (never empty, never a bare string). */
export interface NormalizedSeries {
  x: DataValue[]
  y: number[]
  label: string
  colors: string[]
}

export interface NormalizedConfig {
  type: ChartType
  series: NormalizedSeries[]
  width: number
  height: number
  background: string
  axisTitles: { x: string; y: string }
  pointRadius: number
  lineWidth: number
}

export interface RenderContext {
  ctx: CanvasRenderingContext2D
  width: number
  height: number
}

export type ChartRenderer = (renderCtx: RenderContext, config: NormalizedConfig) => Promise<void>
