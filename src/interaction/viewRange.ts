import type { ViewRange } from '../types'

/**
 * Zoom `current` by `factor` (e.g. 0.85 to zoom in, 1/0.85 to zoom out),
 * keeping `anchor` (a data-space x value, typically the value under the
 * cursor) stationary. Clamped to never exceed `fullExtent` or shrink below
 * `minSpan`.
 */
export function zoomViewRange(
  current: ViewRange,
  anchor: number,
  factor: number,
  fullExtent: ViewRange,
  minSpan: number
): ViewRange {
  const [min, max] = current
  const span = max - min
  const newSpan = clampSpan(span * factor, minSpan, fullExtent[1] - fullExtent[0])
  const ratio = span === 0 ? 0.5 : (anchor - min) / span
  const newMin = anchor - ratio * newSpan
  return clampToExtent([newMin, newMin + newSpan], fullExtent)
}

/**
 * Shift `current` by `delta` (data-space units), clamped so it never moves
 * past `fullExtent`.
 */
export function panViewRange(current: ViewRange, delta: number, fullExtent: ViewRange): ViewRange {
  return clampToExtent([current[0] + delta, current[1] + delta], fullExtent)
}

function clampSpan(span: number, minSpan: number, maxSpan: number): number {
  return Math.min(Math.max(span, minSpan), maxSpan)
}

/**
 * Slide [min, max] back inside fullExtent without changing its span, unless
 * the span itself is larger than the extent (then it snaps to the extent).
 */
function clampToExtent(range: ViewRange, fullExtent: ViewRange): ViewRange {
  const [fullMin, fullMax] = fullExtent
  let [min, max] = range
  const span = max - min

  if (span >= fullMax - fullMin) return [fullMin, fullMax]

  if (min < fullMin) {
    min = fullMin
    max = min + span
  }
  if (max > fullMax) {
    max = fullMax
    min = max - span
  }
  return [min, max]
}
