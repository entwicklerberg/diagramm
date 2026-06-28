import ChartCanvas from '../../components/ChartCanvas'
export default function MultiSeries() {
  return <div className="space-y-8"><h1>Multi-Series Chart</h1><ChartCanvas config={{type:'line', series:[{x:[1,2,3,4], y:[10,20,15,30], color:'#000000'}, {x:[1,2,3,4], y:[5,10,8,15], color:'#a3a3a3'}]}} width={600} height={300} /></div>
}
