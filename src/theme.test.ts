import { afterEach, describe, expect, it } from 'vitest'
import { DEFAULT_THEME, resetDefaultTheme, resolveTheme, setDefaultTheme } from './theme'
import { normalizeConfig } from './normalize'

afterEach(() => resetDefaultTheme())

describe('resolveTheme', () => {
  it('returns the built-in light theme when nothing is set', () => {
    expect(resolveTheme(undefined, undefined)).toEqual(DEFAULT_THEME)
  })

  it('lets the global default override built-in, and the chart theme override global', () => {
    setDefaultTheme({ text: '#e2e8f0', axis: '#475569' })
    const theme = resolveTheme({ text: '#ffffff' }, undefined)
    expect(theme.text).toBe('#ffffff')
    expect(theme.axis).toBe('#475569')
    expect(theme.tickText).toBe(DEFAULT_THEME.tickText)
  })

  it('makes the background shorthand win over the theme background', () => {
    expect(resolveTheme({ background: '#111111' }, '#222222').background).toBe('#222222')
    expect(resolveTheme({ background: '#111111' }, undefined).background).toBe('#111111')
  })

  it('falls back to the built-in palette when a custom palette is empty', () => {
    expect(resolveTheme({ palette: [] }, undefined).palette).toEqual(DEFAULT_THEME.palette)
  })
})

describe('normalizeConfig with themes', () => {
  it('paints series without explicit colors from the theme palette', () => {
    const result = normalizeConfig({ x: [1], y: [1], theme: { palette: ['#000001'] } })
    expect(result.series[0]!.colors).toEqual(['#000001'])
  })

  it('exposes the resolved theme on the normalized config', () => {
    setDefaultTheme({ background: '#151B23' })
    const result = normalizeConfig({ x: [1], y: [1] })
    expect(result.background).toBe('#151B23')
    expect(result.theme.background).toBe('#151B23')
  })
});
