import ChartCanvas from '../../components/ChartCanvas'

export default function AreaChart() {
  return (
    <div className="space-y-8">
      <h1>Area Chart</h1>
      <ChartCanvas config={{type:'area', x:[1,2,3,4], y:[10,25,15,30], color:'#525252'}} width={600} height={300} />
    </div>
  )
}
