import ChartCanvas from '../../components/ChartCanvas'
export default function ScatterChart() {
  return <div className="space-y-8"><h1>Scatter Chart</h1><ChartCanvas config={{type:'scatter', x:[1,2,3,4,5], y:[10,25,15,30,20], color:'#737373'}} width={600} height={300} /></div>
}
