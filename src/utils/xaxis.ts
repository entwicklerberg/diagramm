import type { DataValue } from '../types'

export function isNumericArray(values: DataValue[]): boolean {
  return values.length > 0 && values.every((v) => typeof v === 'number')
}

/** Numbers pass through; strings (categories) become their index so
 * categorical data still plots at evenly spaced positions. */
export function xValuesToNumbers(values: DataValue[]): number[] {
  if (isNumericArray(values)) return values as number[]
  return values.map((_, i) => i)
}

export function xValuesToLabels(values: DataValue[]): string[] {
  return values.map((v) => String(v))
}
