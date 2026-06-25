export interface PlotArea {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

export function computePlotArea(
  width: number,
  height: number,
  axisTitles: { x: string; y: string }
): PlotArea {
  const left = axisTitles.y ? 56 : 40
  const bottom = axisTitles.x ? 48 : 32
  const top = 16
  const right = 16
  return {
    left,
    top,
    right,
    bottom,
    width: Math.max(0, width - left - right),
    height: Math.max(0, height - top - bottom)
  }
}

export function numericExtent(values: number[]): [number, number] {
  if (values.length === 0) return [0, 1]
  let min = values[0]!
  let max = values[0]!
  for (const v of values) {
    if (v < min) min = v
    if (v > max) max = v
  }
  if (min === max) return [min - 1, max + 1]
  return [min, max]
}

export function scaleLinear(domain: [number, number], range: [number, number]): (value: number) => number {
  const [d0, d1] = domain
  const [r0, r1] = range
  const span = d1 - d0 || 1
  return (value: number) => r0 + ((value - d0) / span) * (r1 - r0)
}

export interface BandScale {
  step: number
  bandwidth: number
  position: (index: number) => number
}

export function scaleBand(count: number, range: [number, number], paddingRatio = 0.2): BandScale {
  const [r0, r1] = range
  const totalWidth = r1 - r0
  const step = count > 0 ? totalWidth / count : totalWidth
  const bandwidth = step * (1 - paddingRatio)
  const offset = (step - bandwidth) / 2
  return {
    step,
    bandwidth,
    position: (index: number) => r0 + step * index + offset
  }
}
