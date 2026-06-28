import ChartCanvas from '../../components/ChartCanvas'

export default function BarChart() {
  return <div className="space-y-8"><h1>Bar Chart</h1><ChartCanvas config={{type:'bar', x:['Q1','Q2','Q3','Q4'], y:[40,55,32,60], color:'#000000'}} width={600} height={300} /></div>
}
