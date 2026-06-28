import { Link, useLocation } from 'react-router-dom'
import {
  Home, Zap, Code2, BookOpen, SlidersHorizontal, Terminal, Hash, FileClock,
  LineChart, BarChart3, AreaChart, PieChart, Layers,
} from 'lucide-react'
import { useT } from '../i18n'

export default function Sidebar() {
  const location = useLocation()
  const { t } = useT()

  const overview = [
    { key: 'introduction', path: '/introduction', icon: Home },
    { key: 'features', path: '/features', icon: Zap },
    { key: 'examplesItem', path: '/examples', icon: Code2 },
    { key: 'apiReference', path: '/api-reference', icon: BookOpen },
    { key: 'options', path: '/options', icon: SlidersHorizontal },
    { key: 'methods', path: '/methods', icon: Terminal },
    { key: 'types', path: '/types', icon: Hash },
    { key: 'changelog', path: '/changelog', icon: FileClock },
  ]

  const examples = [
    { key: 'lineChart', path: '/examples/line', icon: LineChart },
    { key: 'barChart', path: '/examples/bar', icon: BarChart3 },
    { key: 'areaChart', path: '/examples/area', icon: AreaChart },
    { key: 'pieChart', path: '/examples/pie', icon: PieChart },
    { key: 'mixedChart', path: '/examples/mixed-chart', icon: Layers },
  ]

  const renderItem = (item: { key: string; path: string; icon: any }) => {
    const Icon = item.icon
    const isActive = location.pathname === item.path
    return (
      <li key={item.path}>
        <Link
          to={item.path}
          className={`flex items-center gap-3 text-sm px-3 py-2 rounded-lg transition ${
            isActive
              ? 'bg-black text-white font-medium'
              : 'text-neutral-600 hover:bg-neutral-100 hover:text-black'
          }`}
        >
          <Icon size={16} />
          {t(`sidebar.${item.key}`)}
        </Link>
      </li>
    )
  }

  return (
    <aside className="w-64 shrink-0 border-r border-neutral-200 px-4 py-8 overflow-y-auto">
      <div className="space-y-8">
        <div>
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider px-3 mb-3">
            {t('sidebar.overview')}
          </p>
          <ul className="space-y-1">{overview.map(renderItem)}</ul>
        </div>

        <div>
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider px-3 mb-3">
            {t('sidebar.examples')}
          </p>
          <ul className="space-y-1">{examples.map(renderItem)}</ul>
        </div>

        <div className="border border-neutral-200 rounded-xl p-4 space-y-4">
          <div>
            <p className="text-xs font-semibold text-black">{t('sidebar.license')}</p>
            <p className="text-sm text-neutral-500">MIT</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-black">{t('sidebar.size')}</p>
            <p className="text-sm text-neutral-500">6.2 kB <span className="text-neutral-400">(gzipped)</span></p>
          </div>
          <div>
            <p className="text-xs font-semibold text-black">{t('sidebar.dependencies')}</p>
            <p className="text-sm text-neutral-500">0</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
