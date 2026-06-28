import CodeBlock from '../components/CodeBlock'

export default function ApiReference() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="mb-4">API Reference</h1>
        <p className="text-neutral-500 mb-6">Complete reference for diagramm functions and types</p>
      </section>

      <section>
        <h2 className="mb-4">drawChart()</h2>
        <CodeBlock
          code={`drawChart(
  canvas: HTMLCanvasElement | string,
  config: ChartConfig
): Promise<void>`}
          language="typescript"
          title="Function Signature"
        />
        <p className="text-neutral-500 mb-4">The main function to render a chart on a canvas element.</p>
      </section>

      <section>
        <h2 className="mb-4">enableZoomPan()</h2>
        <CodeBlock
          code={`enableZoomPan(
  canvas: HTMLCanvasElement,
  config: ChartConfig
): ZoomPanController`}
          language="typescript"
          title="Function Signature"
        />
      </section>

      <section>
        <h2 className="mb-4">ChartConfig</h2>
        <CodeBlock
          code={`interface ChartConfig {
  type?: ChartType
  x?: (number | string)[]
  y?: number[]
  series?: SeriesInput[]
  width?: number
  height?: number
  background?: string
  axisTitles?: { x?: string; y?: string }
}`}
          language="typescript"
        />
      </section>
    </div>
  )
}
