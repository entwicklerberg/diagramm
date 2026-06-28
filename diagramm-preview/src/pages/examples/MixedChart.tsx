import ChartCanvas from '../../components/ChartCanvas'
export default function MixedChart() {
  return <div className="space-y-8"><h1>Mixed Types</h1><ChartCanvas config={{series:[{type:'bar', x:['A','B','C','D'], y:[40,55,32,60], color:'#000000'}, {type:'line', x:['A','B','C','D'], y:[35,50,38,58], color:'#a3a3a3'}, {type:'scatter', x:['A','B','C','D'], y:[42,53,30,62], color:'#000000'}]}} width={600} height={300} /></div>
}
