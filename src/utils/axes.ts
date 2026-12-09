import type { PlotArea } from './scale'
import type { ChartTheme } from '../types'

export interface AxisOptions {
  area: PlotArea
  xLabels: string[]
  xPositions: number[]
  yDomain: [number, number]
  yToPixel: (value: number) => number
  xTitle: string
  yTitle: string
  theme: ChartTheme
}

export function drawAxes(ctx: CanvasRenderingContext2D, opts: AxisOptions): void {
  const { area, xLabels, xPositions, yDomain, yToPixel, xTitle, yTitle, theme } = opts

  ctx.save()
  ctx.strokeStyle = theme.axis
  ctx.fillStyle = theme.tickText
  ctx.lineWidth = 1
  ctx.font = '11px sans-serif'

  ctx.beginPath()
  ctx.moveTo(area.left, area.top)
  ctx.lineTo(area.left, area.top + area.height)
  ctx.lineTo(area.left + area.width, area.top + area.height)
  ctx.stroke()

  const ySteps = 4
  ctx.textAlign = 'right'
  ctx.textBaseline = 'middle'
  for (let i = 0; i <= ySteps; i++) {
    const value = yDomain[0] + ((yDomain[1] - yDomain[0]) * i) / ySteps
    const y = yToPixel(value)
    ctx.fillText(formatTick(value), area.left - 8, y)
    ctx.beginPath()
    ctx.moveTo(area.left - 4, y)
    ctx.lineTo(area.left, y)
    ctx.stroke()
  }

  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  const maxLabels = 12
  const step = Math.max(1, Math.ceil(xLabels.length / maxLabels))
  for (let i = 0; i < xLabels.length; i += step) {
    const x = xPositions[i]
    const label = xLabels[i]
    if (x === undefined || label === undefined) continue
    if (x < area.left || x > area.left + area.width) continue
    ctx.fillText(label, x, area.top + area.height + 6)
  }

  ctx.fillStyle = theme.text
  if (xTitle) {
    ctx.textAlign = 'center'
    ctx.textBaseline = 'bottom'
    ctx.font = '12px sans-serif'
    ctx.fillText(xTitle, area.left + area.width / 2, area.top + area.height + 36)
  }

  if (yTitle) {
    ctx.save()
    ctx.translate(14, area.top + area.height / 2)
    ctx.rotate(-Math.PI / 2)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '12px sans-serif'
    ctx.fillText(yTitle, 0, 0)
    ctx.restore()
  }

  ctx.restore()
}

function formatTick(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2)
}
