import ChartCanvas from '../../components/ChartCanvas'
export default function ZoomPan() {
  return <div className="space-y-8"><h1>Zoom & Pan</h1><ChartCanvas config={{type:'line', x:[1,2,3,4,5,6,7,8,9,10], y:[10,20,15,30,25,35,20,40,15,30]}} width={600} height={300} /></div>
}
