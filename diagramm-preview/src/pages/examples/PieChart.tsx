import ChartCanvas from '../../components/ChartCanvas'
export default function PieChart() {
  return <div className="space-y-8"><h1>Pie Chart</h1><ChartCanvas config={{type:'pie', x:['A','B','C','D'], y:[30,25,20,25], color:['#000000','#a3a3a3','#000000','#737373']}} width={600} height={300} /></div>
}
