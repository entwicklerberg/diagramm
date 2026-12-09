import type { ChartRenderer, NormalizedSeries } from '../types'

export const drawPie: ChartRenderer = async ({ ctx, width, height }, config) => {
  const series = config.series[0]
  if (!series) return

  const total = series.y.reduce((sum, v) => sum + v, 0)
  const radius = Math.max(10, Math.min(width, height) / 2 - 24)
  const cx = width / 2
  const cy = height / 2

  let angle = -Math.PI / 2
  series.y.forEach((value, i) => {
    const slice = total > 0 ? (value / total) * Math.PI * 2 : 0
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.arc(cx, cy, radius, angle, angle + slice)
    ctx.closePath()
    ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
    ctx.fill()
    angle += slice
  })

  drawLegend(ctx, series, cx, cy, radius, config.theme.text)
}

function drawLegend(
  ctx: CanvasRenderingContext2D,
  series: NormalizedSeries,
  cx: number,
  cy: number,
  radius: number,
  textColor: string
): void {
  ctx.save()
  ctx.font = '11px sans-serif'
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  const startY = cy - radius
  series.x.forEach((label, i) => {
    const y = startY + i * 16
    ctx.fillStyle = series.colors[i] ?? series.colors[0] ?? '#3b82f6'
    ctx.fillRect(cx + radius + 12, y - 5, 10, 10)
    ctx.fillStyle = textColor
    ctx.fillText(String(label), cx + radius + 28, y)
  })
  ctx.restore()
}
