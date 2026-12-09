import { DEFAULT_THEME } from '../theme'

/** Цвет серии по индексу из палитры (по умолчанию встроенной); индекс выходит за длину - идём по кругу. */
export function paletteColor(index: number, palette: string[] = DEFAULT_THEME.palette): string {
  const i = ((index % palette.length) + palette.length) % palette.length
  return palette[i]!
}

/** Resolve a series' color spec into exactly one color per data point.
 * A single string is broadcast to every point; an array is cycled. */
export function resolveSeriesColors(
  color: string | string[] | undefined,
  pointCount: number,
  seriesIndex: number,
  palette: string[] = DEFAULT_THEME.palette
): string[] {
  if (Array.isArray(color) && color.length > 0) {
    return Array.from({ length: pointCount }, (_, i) => color[i % color.length]!)
  }
  const resolved = typeof color === 'string' ? color : paletteColor(seriesIndex, palette)
  return Array.from({ length: pointCount }, () => resolved)
}
