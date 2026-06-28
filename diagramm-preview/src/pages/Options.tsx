export default function Options() {
  return (
    <div className="space-y-8">
      <h1>Configuration Options</h1>
      <p className="text-neutral-500">All available configuration options for ChartConfig</p>

      <div className="space-y-6">
        <div className="demo-card">
          <h3 className="font-semibold mb-2">type</h3>
          <p className="text-neutral-500 text-sm">Chart type: line | area | bar | scatter | pie (default: line)</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">width</h3>
          <p className="text-neutral-500 text-sm">Canvas width in pixels (default: 600)</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">height</h3>
          <p className="text-neutral-500 text-sm">Canvas height in pixels (default: 400)</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">background</h3>
          <p className="text-neutral-500 text-sm">Background color (default: #ffffff)</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">color</h3>
          <p className="text-neutral-500 text-sm">Single color or array of colors for series</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">axisTitles</h3>
          <p className="text-neutral-500 text-sm">Labels for x and y axes</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">point.radius</h3>
          <p className="text-neutral-500 text-sm">Size of data points (default: 3)</p>
        </div>

        <div className="demo-card">
          <h3 className="font-semibold mb-2">line.width</h3>
          <p className="text-neutral-500 text-sm">Line thickness (default: 2)</p>
        </div>
      </div>
    </div>
  )
}
