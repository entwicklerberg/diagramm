import { Feather, Zap, Palette, Smartphone } from 'lucide-react'
import CodeBlock from '../components/CodeBlock'
import ChartCanvas from '../components/ChartCanvas'
import { useT } from '../i18n'

const MONO = ['#000000', '#525252', '#a3a3a3', '#d4d4d4']

export default function Introduction() {
  const { t } = useT()

  const features = [
    { icon: Feather, title: t('features.lightweight'), desc: t('features.lightweightDesc') },
    { icon: Zap, title: t('features.fast'), desc: t('features.fastDesc') },
    { icon: Palette, title: t('features.customizable'), desc: t('features.customizableDesc') },
    { icon: Smartphone, title: t('features.responsive'), desc: t('features.responsiveDesc') },
  ]

  return (
    <div className="space-y-16">
      {/* Introduction */}
      <section>
        <h2 className="mb-4">{t('intro.title')}</h2>
        <p className="mb-6 leading-relaxed">{t('intro.text')}</p>
        <CodeBlock
          code={`import { drawChart } from 'diagramm'

drawChart('#chart', {
  type: 'line',
  x: [1, 2, 3, 4, 5],
  y: [10, 20, 30, 40, 50],
  color: '#000'
})`}
          language="javascript"
        />
      </section>

      {/* Features */}
      <section>
        <h2 className="mb-6">{t('features.title')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon
            return (
              <div key={f.title}>
                <Icon size={22} className="text-black mb-3" strokeWidth={1.5} />
                <h3 className="mb-1">{f.title}</h3>
                <p className="text-sm text-neutral-500">{f.desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Examples */}
      <section>
        <h2 className="mb-6">{t('examples.title')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <ChartCanvas title={t('examples.line')} config={{ type: 'line', x: ['Jan','Feb','Mar','Apr','May','Jun'], y: [10,20,15,30,25,40], color: '#000' }} width={340} height={210} />
          <ChartCanvas title={t('examples.bar')} config={{ type: 'bar', x: ['Jan','Feb','Mar','Apr','May','Jun'], y: [20,45,30,20,48,40], color: '#000' }} width={340} height={210} />
          <ChartCanvas title={t('examples.area')} config={{ type: 'area', x: ['Jan','Feb','Mar','Apr','May','Jun'], y: [15,25,20,35,30,45], color: '#737373' }} width={340} height={210} />
          <ChartCanvas title={t('examples.pie')} config={{ type: 'pie', x: ['Direct','Referral','Social','Other'], y: [40,25,20,15], color: MONO }} width={340} height={210} />
          <ChartCanvas title={t('examples.mixed')} config={{ series: [{ type: 'bar', x: ['Jan','Feb','Mar','Apr','May','Jun'], y: [15,12,18,30,22,40], color: '#000' }, { type: 'line', x: ['Jan','Feb','Mar','Apr','May','Jun'], y: [20,18,25,38,30,45], color: '#a3a3a3' }] }} width={340} height={210} />
        </div>
      </section>

      {/* Installation */}
      <section>
        <h2 className="mb-6">{t('installation.title')}</h2>
        <p className="text-sm text-neutral-500 mb-3">{t('installation.via')}</p>
        <CodeBlock code="npm install diagramm" language="bash" />
      </section>
    </div>
  )
}
