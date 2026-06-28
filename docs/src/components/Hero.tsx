import { Star, Github } from 'lucide-react'
import ChartCanvas from './ChartCanvas'
import { useT } from '../i18n'

export default function Hero() {
  const { t } = useT()
  return (
    <div className="bg-black text-white px-8 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-5xl font-bold text-white">diagramm</h1>
            <span className="text-xs border border-neutral-700 rounded px-2 py-1 text-neutral-400">
              v0.1.0
            </span>
          </div>
          <p className="text-xl text-neutral-300 mb-3">{t('hero.tagline')}</p>
          <p className="text-sm text-neutral-500 mb-8 max-w-md">
            {t('hero.description')}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white text-black px-4 py-2.5 rounded-lg font-mono text-sm flex items-center gap-2">
              <span className="text-neutral-400">&gt;_</span>
              npm install diagramm
            </div>
            <button className="flex items-center gap-2 border border-neutral-700 rounded-lg px-4 py-2.5 text-sm hover:bg-neutral-900 transition">
              <Star size={16} />
              Star
              <span className="text-neutral-500">1.2k</span>
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 border border-neutral-700 rounded-lg px-4 py-2.5 text-sm hover:bg-neutral-900 transition"
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>

        <div className="bg-neutral-950 border border-neutral-800 rounded-2xl p-4 flex justify-center">
          <ChartCanvas
            bare
            config={{
              type: 'line',
              x: [1, 2, 3, 4, 5, 6, 7, 8],
              y: [15, 22, 18, 28, 25, 35, 32, 42],
              color: '#ffffff',
              background: '#0a0a0a',
            }}
            width={480}
            height={260}
          />
        </div>
      </div>
    </div>
  )
}
