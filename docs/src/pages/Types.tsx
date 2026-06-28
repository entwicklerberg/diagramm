import CodeBlock from '../components/CodeBlock'

export default function Types() {
  return (
    <div className="space-y-8">
      <h1>TypeScript Types</h1>
      <p className="text-neutral-500">Type definitions for diagramm</p>

      <section>
        <h2>ChartType</h2>
        <CodeBlock code={`type ChartType = 'line' | 'area' | 'bar' | 'scatter' | 'pie'`} language="typescript" />
      </section>

      <section>
        <h2>SeriesInput</h2>
        <CodeBlock code={`interface SeriesInput {
  x: (number | string)[]
  y: number[]
  label?: string
  color?: string | string[]
  type?: ChartType
}`} language="typescript" />
      </section>

      <section>
        <h2>ChartConfig</h2>
        <CodeBlock code={`interface ChartConfig {
  type?: ChartType
  x?: (number | string)[]
  y?: number[]
  series?: SeriesInput[]
  width?: number
  height?: number
  axisTitles?: { x?: string; y?: string }
}`} language="typescript" />
      </section>
    </div>
  )
}
