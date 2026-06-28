import CodeBlock from '../../components/CodeBlock'
import ChartCanvas from '../../components/ChartCanvas'

export default function LineChart() {
  return (
    <div className="space-y-8">
      <h1>Line Chart</h1>
      <p className="text-neutral-500">Basic line chart for displaying trends</p>

      <ChartCanvas config={{type:'line', x:[1,2,3,4,5,6], y:[10,25,15,30,20,35], color:'#000000'}} width={600} height={300} />

      <CodeBlock code={`await drawChart('#chart', {
  type: 'line',
  x: [1, 2, 3, 4, 5, 6],
  y: [10, 25, 15, 30, 20, 35],
  color: '#000000'
})`} language="typescript" />
    </div>
  )
}
