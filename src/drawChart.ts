import type { ChartConfig } from './types'
import { normalizeConfig } from './normalize'
import { rendererRegistry } from './registry'
import { renderCombo } from './renderCombo'
import { prepareRenderContext, resolveCanvas } from './utils/canvas'

/**
 * Render a chart onto a canvas. Accepts either a canvas element or a CSS
 * selector string. Always async so future renderers can do real async work
 * (e.g. loading fonts/images) without changing the public signature.
 *
 * If every series resolved to the same type, that type's renderer draws
 * the whole chart (unchanged single-type behavior). If series resolved to
 * more than one type (e.g. bars + a line overlay), renderCombo draws them
 * together on shared axes instead.
 */
export async function drawChart(canvas: HTMLCanvasElement | string, config: ChartConfig): Promise<void> {
  const normalized = normalizeConfig(config)
  const element = resolveCanvas(canvas)
  const renderContext = prepareRenderContext(element, normalized.width, normalized.height, normalized.background)

  const types = new Set(normalized.series.map((s) => s.type))
  if (types.size === 1) {
    const renderer = rendererRegistry[normalized.series[0]!.type]
    await renderer(renderContext, normalized)
  } else {
    await renderCombo(renderContext, normalized)
  }
}
