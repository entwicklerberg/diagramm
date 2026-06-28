import CodeBlock from '../components/CodeBlock'

export default function Installation() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="mb-4">Installation</h1>
        <p className="text-neutral-500 mb-6">
          Get diagramm up and running in seconds with npm or yarn
        </p>
      </section>

      <section>
        <h2 className="mb-4">NPM</h2>
        <CodeBlock
          code="npm install diagramm"
          language="bash"
        />
      </section>

      <section>
        <h2 className="mb-4">Yarn</h2>
        <CodeBlock
          code="yarn add diagramm"
          language="bash"
        />
      </section>

      <section>
        <h2 className="mb-4">Pnpm</h2>
        <CodeBlock
          code="pnpm add diagramm"
          language="bash"
        />
      </section>

      <section>
        <h2 className="mb-4">Module Formats</h2>
        <p className="text-neutral-500 mb-4">
          diagramm ships with three module formats:
        </p>
        <ul className="space-y-2 text-neutral-500">
          <li className="flex gap-2">
            <span>•</span>
            <span><code className="bg-neutral-100">ESM</code> - Modern ES modules (recommended)</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span><code className="bg-neutral-100">CommonJS</code> - Node.js compatible</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span><code className="bg-neutral-100">TypeScript</code> - Full type definitions</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-4">Basic Usage</h2>
        <CodeBlock
          code={`import { drawChart } from 'diagramm'

const canvas = document.getElementById('chart')
await drawChart(canvas, {
  type: 'line',
  x: [1, 2, 3, 4],
  y: [10, 20, 15, 30]
})`}
          language="typescript"
        />
      </section>

      <section>
        <h2 className="mb-4">React Usage</h2>
        <CodeBlock
          code={`import { useRef, useEffect } from 'react'
import { drawChart } from 'diagramm'

export default function Chart() {
  const ref = useRef(null)

  useEffect(() => {
    drawChart(ref.current, {
      x: [1, 2, 3, 4],
      y: [10, 20, 15, 30]
    })
  }, [])

  return <canvas ref={ref} />
}`}
          language="typescript"
        />
      </section>

      <section>
        <h2 className="mb-4">Browser Support</h2>
        <p className="text-neutral-500">
          diagramm works in all modern browsers that support Canvas and ES6. Internet Explorer is not supported.
        </p>
      </section>
    </div>
  )
}
