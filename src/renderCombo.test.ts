import { describe, expect, it } from 'vitest'
import { groupSeriesByType } from './renderCombo'
import type { NormalizedSeries } from './types'

function series(type: NormalizedSeries['type'], label: string): NormalizedSeries {
  return { x: [1, 2], y: [1, 2], label, colors: ['#000', '#000'], type }
}

describe('groupSeriesByType', () => {
  it('buckets series by their resolved type', () => {
    const groups = groupSeriesByType([
      series('bar', 'b1'),
      series('line', 'l1'),
      series('bar', 'b2'),
      series('scatter', 's1')
    ])
    expect(groups.bar.map((s) => s.label)).toEqual(['b1', 'b2'])
    expect(groups.line.map((s) => s.label)).toEqual(['l1'])
    expect(groups.scatter.map((s) => s.label)).toEqual(['s1'])
    expect(groups.area).toEqual([])
  })

  it('ignores a pie series rather than crashing (mixing is rejected upstream in normalize)', () => {
    const groups = groupSeriesByType([series('pie', 'p1'), series('line', 'l1')])
    expect(groups.line.map((s) => s.label)).toEqual(['l1'])
  })
})
