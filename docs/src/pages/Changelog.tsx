export default function Changelog() {
  return (
    <div className="space-y-8">
      <h1>Changelog</h1>
      <section className="demo-card">
        <h2 className="mb-2">v0.1.0 - Initial Release</h2>
        <ul className="space-y-2 text-neutral-500 text-sm">
          <li>5 chart types: line, area, bar, scatter, pie</li>
          <li>Async canvas rendering</li>
          <li>Multi-series support</li>
          <li>Interactive zoom & pan</li>
          <li>Full TypeScript support</li>
          <li>Zero dependencies</li>
        </ul>
      </section>
    </div>
  )
}
