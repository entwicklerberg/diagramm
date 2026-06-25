import { describe, expect, it } from 'vitest'
import { normalizeConfig } from './normalize'

describe('normalizeConfig', () => {
  it('treats top-level x/y as a single series with defaults', () => {
    const result = normalizeConfig({ x: [1, 2, 3], y: [10, 20, 30] })
    expect(result.type).toBe('line')
    expect(result.series).toHaveLength(1)
    expect(result.series[0]!.x).toEqual([1, 2, 3])
    expect(result.series[0]!.y).toEqual([10, 20, 30])
    expect(result.series[0]!.label).toBe('Series 1')
    expect(result.series[0]!.colors).toHaveLength(3)
  })

  it('passes through an explicit series array and labels each one', () => {
    const result = normalizeConfig({
      type: 'bar',
      series: [
        { x: ['a', 'b'], y: [1, 2], label: 'A' },
        { x: ['a', 'b'], y: [3, 4] }
      ]
    })
    expect(result.type).toBe('bar')
    expect(result.series).toHaveLength(2)
    expect(result.series[0]!.label).toBe('A')
    expect(result.series[1]!.label).toBe('Series 2')
  })

  it('throws when x and y lengths do not match', () => {
    expect(() => normalizeConfig({ x: [1, 2], y: [1] })).toThrow(/mismatched/)
  })

  it('throws when neither series nor x/y is provided', () => {
    expect(() => normalizeConfig({})).toThrow(/provide either/)
  })

  it('applies defaults for size, background and styling', () => {
    const result = normalizeConfig({ x: [1], y: [1] })
    expect(result.width).toBe(600)
    expect(result.height).toBe(400)
    expect(result.background).toBe('#ffffff')
    expect(result.pointRadius).toBe(3)
    expect(result.lineWidth).toBe(2)
  })

  it('resolves each series type from its own override, falling back to the chart-level type', () => {
    const result = normalizeConfig({
      type: 'bar',
      series: [
        { x: [1, 2], y: [1, 2] },
        { x: [1, 2], y: [3, 4], type: 'line' }
      ]
    })
    expect(result.series[0]!.type).toBe('bar')
    expect(result.series[1]!.type).toBe('line')
  })

  it('defaults every series to line when no chart-level or series-level type is given', () => {
    const result = normalizeConfig({ x: [1, 2], y: [1, 2] })
    expect(result.series[0]!.type).toBe('line')
  })

  it('throws when pie is mixed with another chart type', () => {
    expect(() =>
      normalizeConfig({
        series: [
          { x: ['a', 'b'], y: [1, 2], type: 'pie' },
          { x: [1, 2], y: [3, 4], type: 'line' }
        ]
      })
    ).toThrow(/pie.*cannot be combined/)
  })

  it('allows a lone pie series even without a chart-level type', () => {
    const result = normalizeConfig({ series: [{ x: ['a', 'b'], y: [1, 2], type: 'pie' }] })
    expect(result.series[0]!.type).toBe('pie')
  })
})
