import { describe, expect, it } from 'vitest'
import { panViewRange, zoomViewRange } from './viewRange'

describe('zoomViewRange', () => {
  it('shrinks the span by the given factor', () => {
    const result = zoomViewRange([0, 10], 5, 0.5, [0, 100], 0.1)
    expect(result[1] - result[0]).toBeCloseTo(5)
  })

  it('keeps the anchor stationary while zooming', () => {
    const [min, max] = zoomViewRange([0, 10], 2, 0.5, [0, 100], 0.1)
    const anchorRatioBefore = 2 / 10
    const anchorRatioAfter = (2 - min) / (max - min)
    expect(anchorRatioAfter).toBeCloseTo(anchorRatioBefore, 5)
  })

  it('never zooms in below minSpan', () => {
    const result = zoomViewRange([0, 1], 0.5, 0.01, [0, 100], 1)
    expect(result[1] - result[0]).toBeCloseTo(1)
  })

  it('never zooms out past the full extent', () => {
    const result = zoomViewRange([20, 30], 25, 100, [0, 100], 0.1)
    expect(result).toEqual([0, 100])
  })
})

describe('panViewRange', () => {
  it('shifts the range by delta', () => {
    expect(panViewRange([10, 20], 5, [0, 100])).toEqual([15, 25])
  })

  it('clamps at the lower edge of the full extent', () => {
    expect(panViewRange([5, 15], -10, [0, 100])).toEqual([0, 10])
  })

  it('clamps at the upper edge of the full extent', () => {
    expect(panViewRange([90, 95], 10, [0, 100])).toEqual([95, 100])
  })

  it('preserves the span while clamping', () => {
    const [min, max] = panViewRange([95, 99], 10, [0, 100])
    expect(max - min).toBeCloseTo(4)
  })
})
