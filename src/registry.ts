import type { ChartRenderer, ChartType } from './types'
import { drawLine } from './charts/line'
import { drawArea } from './charts/area'
import { drawBar } from './charts/bar'
import { drawScatter } from './charts/scatter'
import { drawPie } from './charts/pie'

export const rendererRegistry: Record<ChartType, ChartRenderer> = {
  line: drawLine,
  area: drawArea,
  bar: drawBar,
  scatter: drawScatter,
  pie: drawPie
}
