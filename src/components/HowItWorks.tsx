import { Search, ShoppingCart, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Выберите событие',
    description:
      'Изучите сотни активных рынков: президентские выборы, решения центробанков, матчи чемпионата. Каждый рынок имеет чёткий критерий разрешения.',
    accent: '#1E5EFF',
    highlight: 'Чёткие правила для каждого рынка',
  },
  {
    number: '02',
    icon: ShoppingCart,
    title: 'Купите контракты исходов',
    description:
      'Приобретайте контракты «Да» или «Нет» по рыночной цене, отражающей коллективную вероятность. Цена контракта — это и есть вероятность: ¢65 означает 65%.',
    accent: '#2BC4B7',
    highlight: 'Рыночное ценообразование',
  },
  {
    number: '03',
    icon: TrendingUp,
    title: 'Получите прибыль при правильном прогнозе',
    description:
      'Если событие разрешается в вашу пользу, контракт оплачивается по $1. Вы также можете выйти из позиции досрочно, зафиксировав прибыль или ограничив убыток.',
    accent: '#1E5EFF',
    highlight: 'Чёткое и прозрачное урегулирование',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 px-4 relative">
      <div className="absolute inset-0 bg-teal-glow pointer-events-none" />
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(43,196,183,0.1)', color: '#2BC4B7', border: '1px solid rgba(43,196,183,0.2)' }}
          >
            Просто. Прозрачно. Эффективно.
          </div>
          <h2 className="section-title mb-4">Как это работает</h2>
          <p className="section-subtitle mx-auto text-center">
            Три шага до вашего первого торгового решения. Никакого казино — только рыночная логика и коллективный интеллект.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative group">
                {/* Connector line on desktop */}
                {idx < steps.length - 1 && (
                  <div
                    className="hidden md:block absolute top-12 left-full w-full h-px z-10"
                    style={{
                      background: 'linear-gradient(90deg, rgba(30,94,255,0.4), transparent)',
                      width: 'calc(100% - 3rem)',
                      left: '50%',
                    }}
                  />
                )}

                <div className="card h-full group-hover:border-blue-500/30 transition-all duration-300">
                  {/* Number + icon row */}
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${step.accent}20`, border: `1px solid ${step.accent}40` }}
                    >
                      <Icon size={22} style={{ color: step.accent }} />
                    </div>
                    <span
                      className="text-4xl font-extrabold leading-none"
                      style={{ color: `${step.accent}20` }}
                    >
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-white text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{step.description}</p>

                  {/* Highlight tag */}
                  <div
                    className="inline-block px-3 py-1 rounded-lg text-xs font-semibold"
                    style={{ background: `${step.accent}15`, color: step.accent }}
                  >
                    ✓ {step.highlight}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div
          className="mt-12 rounded-2xl p-6 text-center"
          style={{ background: 'rgba(30,94,255,0.05)', border: '1px solid rgba(30,94,255,0.15)' }}
        >
          <p className="text-gray-300 text-sm">
            <span className="text-white font-semibold">Как формируется цена?</span>{' '}
            Рыночная цена — это агрегированная вероятность, вычисленная из реальных сделок тысяч участников. 
            Она не устанавливается платформой — её определяет сам рынок, как на фондовой бирже.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

