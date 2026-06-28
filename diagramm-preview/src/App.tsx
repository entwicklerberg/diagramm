import { HashRouter, Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Introduction from './pages/Introduction'
import Installation from './pages/Installation'
import ApiReference from './pages/ApiReference'
import Options from './pages/Options'
import Types from './pages/Types'
import Changelog from './pages/Changelog'
import LineChart from './pages/examples/LineChart'
import AreaChart from './pages/examples/AreaChart'
import BarChart from './pages/examples/BarChart'
import ScatterChart from './pages/examples/ScatterChart'
import PieChart from './pages/examples/PieChart'
import MultiSeries from './pages/examples/MultiSeries'
import MixedChart from './pages/examples/MixedChart'
import ZoomPan from './pages/examples/ZoomPan'

function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/' || location.pathname === '/introduction'

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      {isHome && <Hero />}
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <div className="max-w-4xl mx-auto px-10 py-12">
            <Routes>
              <Route path="/" element={<Introduction />} />
              <Route path="/introduction" element={<Introduction />} />
              <Route path="/installation" element={<Installation />} />
              <Route path="/api-reference" element={<ApiReference />} />
              <Route path="/options" element={<Options />} />
              <Route path="/types" element={<Types />} />
              <Route path="/changelog" element={<Changelog />} />
              <Route path="/examples/line" element={<LineChart />} />
              <Route path="/examples/area" element={<AreaChart />} />
              <Route path="/examples/bar" element={<BarChart />} />
              <Route path="/examples/scatter" element={<ScatterChart />} />
              <Route path="/examples/pie" element={<PieChart />} />
              <Route path="/examples/multi-series" element={<MultiSeries />} />
              <Route path="/examples/mixed-chart" element={<MixedChart />} />
              <Route path="/examples/zoom-pan" element={<ZoomPan />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  )
}
