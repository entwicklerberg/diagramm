import { describe, expect, it } from 'vitest'
import { rendererRegistry } from './registry'

describe('rendererRegistry', () => {
  it('maps every supported chart type to a renderer function', () => {
    const types: Array<keyof typeof rendererRegistry> = ['line', 'area', 'bar', 'scatter', 'pie']
    for (const type of types) {
      expect(typeof rendererRegistry[type]).toBe('function')
    }
  })
})
