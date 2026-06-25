import type { RenderContext } from '../types'

export function resolveCanvas(target: HTMLCanvasElement | string): HTMLCanvasElement {
  if (typeof target === 'string') {
    const el = document.querySelector(target)
    if (!(el instanceof HTMLCanvasElement)) {
      throw new Error(`diagramm: no <canvas> found for selector "${target}"`)
    }
    return el
  }
  return target
}

export function prepareRenderContext(
  canvas: HTMLCanvasElement,
  width: number,
  height: number,
  background: string
): RenderContext {
  const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
  canvas.width = width * dpr
  canvas.height = height * dpr
  canvas.style.width = `${width}px`
  canvas.style.height = `${height}px`

  const ctx = canvas.getContext('2d')
  if (!ctx) {
    throw new Error('diagramm: canvas 2d context is not available')
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = background
  ctx.fillRect(0, 0, width, height)

  return { ctx, width, height }
}
