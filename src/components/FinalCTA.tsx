import { ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  return (
    <section id="start" className="py-24 px-4 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(43,196,183,0.3), transparent)' }}
      />
      {/* Glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(30,94,255,0.12) 0%, transparent 70%)' }} />

      <div className="max-w-3xl mx-auto relative z-10 text-center">
        {/* Badge */}
        <div
          className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-6"
          style={{ background: 'rgba(43,196,183,0.1)', color: '#2BC4B7', border: '1px solid rgba(43,196,183,0.2)' }}
        >
          Присоединяйтесь уже сегодня
        </div>

        {/* Headline */}
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6">
          Ваш анализ стоит{' '}
          <span className="text-gradient">реальных денег</span>
        </h2>

        {/* Subtext */}
        <p className="text-gray-300 text-lg leading-relaxed mb-8">
          Тысячи аналитиков, журналистов, трейдеров и экспертов уже зарабатывают на своих прогнозах. 
          Присоединяйтесь к самому точному предсказательному рынку на русском языке.
        </p>

        {/* Trust points */}
        <div className="flex flex-wrap gap-4 justify-center mb-10">
          {[
            '✓ Регистрация за 2 минуты',
            '✓ Первый депозит от $10',
            '✓ Нет скрытых комиссий',
            '✓ 100% прозрачность',
          ].map((point) => (
            <span
              key={point}
              className="text-sm px-4 py-2 rounded-full font-medium"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#AAB3C5' }}
            >
              {point}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="btn-primary text-base px-10 py-4 gap-2 shadow-glow-blue"
            style={{ fontSize: '16px' }}
          >
            Начать торговлю
            <ArrowRight size={20} />
          </button>
          <button className="btn-secondary text-base px-10 py-4">
            Изучить рынки →
          </button>
        </div>

        {/* Sticky mobile CTA note */}
        <p className="text-gray-500 text-xs mt-8">
          Торговля предсказательными контрактами несёт в себе риски. Инвестируйте только то, что можете позволить себе потерять.
        </p>
      </div>
    </section>
  );
};

export default FinalCTA;

