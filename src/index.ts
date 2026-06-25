import type { ChartConfig } from './types'
import { normalizeConfig } from './normalize'
import { rendererRegistry } from './registry'
import { prepareRenderContext, resolveCanvas } from './utils/canvas'

export type { ChartConfig, ChartType, DataValue, SeriesInput } from './types'
export { drawLine } from './charts/line'
export { drawArea } from './charts/area'
export { drawBar } from './charts/bar'
export { drawScatter } from './charts/scatter'
export { drawPie } from './charts/pie'

/**
 * Render a chart onto a canvas. Accepts either a canvas element or a CSS
 * selector string. Always async so future renderers can do real async work
 * (e.g. loading fonts/images) without changing the public signature.
 */
export async function drawChart(canvas: HTMLCanvasElement | string, config: ChartConfig): Promise<void> {
  const normalized = normalizeConfig(config)
  const element = resolveCanvas(canvas)
  const renderContext = prepareRenderContext(element, normalized.width, normalized.height, normalized.background)
  const renderer = rendererRegistry[normalized.type]
  await renderer(renderContext, normalized)
}
