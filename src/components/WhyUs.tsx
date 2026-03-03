import { CheckCircle2 } from 'lucide-react';

const features = [
  {
    emoji: '📊',
    title: 'Рыночное ценообразование',
    description: 'Цены формируются реальными сделками, а не алгоритмами платформы. Полная прозрачность процесса.',
    accent: '#1E5EFF',
  },
  {
    emoji: '🔒',
    title: 'Безопасная инфраструктура',
    description: 'Мультиуровневое шифрование, холодное хранилище активов и страховой фонд для защиты позиций.',
    accent: '#2BC4B7',
  },
  {
    emoji: '⚡',
    title: 'Быстрые депозиты и выводы',
    description: 'Пополнение счёта за минуты через криптовалюту. Вывод средств обрабатывается в течение 24 часов.',
    accent: '#1E5EFF',
  },
  {
    emoji: '🧠',
    title: 'Коллективный интеллект',
    description: 'Агрегированные прогнозы тысяч участников исторически превосходят мнение экспертов.',
    accent: '#2BC4B7',
  },
  {
    emoji: '📈',
    title: 'Аналитика в реальном времени',
    description: 'Графики движения вероятностей, исторические данные, инструменты технического анализа.',
    accent: '#1E5EFF',
  },
  {
    emoji: '⚖️',
    title: 'Управление риском',
    description: 'Устанавливайте стоп-лосс и тейк-профит, диверсифицируйте портфель, отслеживайте P&L.',
    accent: '#2BC4B7',
  },
  {
    emoji: '🌐',
    title: 'Прозрачность данных',
    description: 'Все сделки публичны. История цен, книга ордеров и объём доступны каждому участнику.',
    accent: '#1E5EFF',
  },
];

const WhyUs = () => {
  return (
    <section id="why-us" className="py-24 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-50" />
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(30,94,255,0.3), transparent)' }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(30,94,255,0.1)', color: '#7AA3FF', border: '1px solid rgba(30,94,255,0.2)' }}
          >
            Почему PredictX
          </div>
          <h2 className="section-title mb-4">Не казино. Не биржа. Нечто новое.</h2>
          <p className="section-subtitle mx-auto text-center">
            Предсказательный рынок — это финансовый инструмент, где ваша аналитика и информация 
            напрямую конвертируются в результат.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="card group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                  style={{ background: `${f.accent}15` }}
                >
                  {f.emoji}
                </div>
                <div>
                  <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
                </div>
              </div>
            </div>
          ))}

          {/* CTA card */}
          <div
            className="rounded-2xl p-6 flex flex-col justify-between sm:col-span-2 lg:col-span-1"
            style={{
              background: 'linear-gradient(135deg, rgba(30,94,255,0.15) 0%, rgba(43,196,183,0.1) 100%)',
              border: '1px solid rgba(30,94,255,0.25)',
            }}
          >
            <div>
              <h3 className="text-white font-bold text-lg mb-3">Готовы начать?</h3>
              <ul className="space-y-2 mb-6">
                {['Регистрация за 2 минуты', 'Первый депозит от $10', 'Нет скрытых комиссий'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 size={14} className="text-teal-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <button className="btn-primary w-full">Создать аккаунт</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;

