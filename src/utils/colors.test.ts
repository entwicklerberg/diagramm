import { describe, expect, it } from 'vitest'
import { paletteColor, resolveSeriesColors } from './colors'

describe('resolveSeriesColors', () => {
  it('broadcasts a single color string to every point', () => {
    expect(resolveSeriesColors('#ff0000', 3, 0)).toEqual(['#ff0000', '#ff0000', '#ff0000'])
  })

  it('cycles an array of colors across points', () => {
    expect(resolveSeriesColors(['#a', '#b'], 5, 0)).toEqual(['#a', '#b', '#a', '#b', '#a'])
  })

  it('falls back to the default palette by series index when no color is given', () => {
    expect(resolveSeriesColors(undefined, 2, 0)).toEqual([paletteColor(0), paletteColor(0)])
    expect(resolveSeriesColors(undefined, 1, 1)).toEqual([paletteColor(1)])
  })
})

describe('paletteColor', () => {
  it('wraps around for indices beyond the palette length', () => {
    expect(paletteColor(0)).toBe(paletteColor(8))
  })
})
