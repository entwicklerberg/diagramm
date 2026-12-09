import type { ChartTheme } from './types'

/** Встроенная светлая тема: используется, если ни глобальная, ни тема графика цвет не задали. */
export const DEFAULT_THEME: ChartTheme = {
  background: '#ffffff',
  text: '#334155',
  tickText: '#475569',
  axis: '#94a3b8',
  palette: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316']
}

let defaultTheme: Partial<ChartTheme> = {}

/**
 * Задаёт тему для всех графиков приложения. Поля мержатся с предыдущими вызовами.
 * Тема отдельного графика (`ChartConfig.theme`) имеет приоритет над глобальной.
 *
 * @example
 * setDefaultTheme({ background: '#151B23', text: '#e2e8f0', tickText: '#94a3b8', axis: '#475569' })
 */
export function setDefaultTheme(theme: Partial<ChartTheme>): void {
  defaultTheme = { ...defaultTheme, ...theme }
}

/** Сбрасывает глобальную тему к встроенной светлой. */
export function resetDefaultTheme(): void {
  defaultTheme = {}
}

/**
 * Склеивает встроенную, глобальную и тему графика (по полям, по возрастанию приоритета).
 * Пустая палитра заменяется встроенной, иначе выбор цвета по индексу ломается.
 */
export function resolveTheme(chartTheme: Partial<ChartTheme> | undefined, background: string | undefined): ChartTheme {
  const merged: ChartTheme = { ...DEFAULT_THEME, ...defaultTheme, ...chartTheme }
  return {
    ...merged,
    background: background ?? merged.background,
    palette: merged.palette.length > 0 ? merged.palette : DEFAULT_THEME.palette
  }
}
