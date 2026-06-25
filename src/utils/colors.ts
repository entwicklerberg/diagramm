const DEFAULT_PALETTE = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316'
]

export function paletteColor(index: number): string {
  const i = ((index % DEFAULT_PALETTE.length) + DEFAULT_PALETTE.length) % DEFAULT_PALETTE.length
  return DEFAULT_PALETTE[i]!
}

/** Resolve a series' color spec into exactly one color per data point.
 * A single string is broadcast to every point; an array is cycled. */
export function resolveSeriesColors(
  color: string | string[] | undefined,
  pointCount: number,
  seriesIndex: number
): string[] {
  if (Array.isArray(color) && color.length > 0) {
    return Array.from({ length: pointCount }, (_, i) => color[i % color.length]!)
  }
  const resolved = typeof color === 'string' ? color : paletteColor(seriesIndex)
  return Array.from({ length: pointCount }, () => resolved)
}
