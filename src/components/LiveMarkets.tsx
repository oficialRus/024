import { ArrowRight } from 'lucide-react';

const MiniSparkline = ({ points, color = '#2BC4B7', up = true }: { points: string; color?: string; up?: boolean }) => (
  <svg viewBox="0 0 60 24" className="w-full h-full" fill="none">
    <polyline points={points} stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id={`sg${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={color} stopOpacity="0.25" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </linearGradient>
    </defs>
  </svg>
);

const markets = [
  {
    category: 'Политика',
    categoryColor: '#1E5EFF',
    items: [
      {
        title: 'Выборы президента США 2028: победит демократ?',
        probability: 48,
        yes: '¢48',
        no: '¢52',
        volume: '$340K',
        points: '0,20 10,16 20,18 30,12 40,14 50,8 60,6',
        up: true,
      },
      {
        title: 'Новые санкции ЕС против России в 2026?',
        probability: 72,
        yes: '¢72',
        no: '¢28',
        volume: '$128K',
        points: '0,18 10,14 20,15 30,10 40,8 50,6 60,4',
        up: true,
      },
    ],
  },
  {
    category: 'Экономика',
    categoryColor: '#2BC4B7',
    items: [
      {
        title: 'Инфляция в России превысит 10% в 2026?',
        probability: 39,
        yes: '¢39',
        no: '¢61',
        volume: '$215K',
        points: '0,6 10,8 20,7 30,12 40,14 50,18 60,20',
        up: false,
      },
      {
        title: 'S&P 500 завершит 2026 выше 6000?',
        probability: 61,
        yes: '¢61',
        no: '¢39',
        volume: '$420K',
        points: '0,20 10,16 20,14 30,10 40,8 50,6 60,4',
        up: true,
      },
    ],
  },
  {
    category: 'Спорт',
    categoryColor: '#7AA3FF',
    items: [
      {
        title: 'Реал Мадрид выиграет Лигу Чемпионов 2026?',
        probability: 22,
        yes: '¢22',
        no: '¢78',
        volume: '$190K',
        points: '0,8 10,10 20,12 30,14 40,16 50,18 60,20',
        up: false,
      },
      {
        title: 'Формула-1: Феррари возьмёт Кубок Конструкторов?',
        probability: 35,
        yes: '¢35',
        no: '¢65',
        volume: '$95K',
        points: '0,6 10,8 20,10 30,14 40,16 50,18 60,20',
        up: false,
      },
    ],
  },
];

const LiveMarkets = () => {
  return (
    <section id="markets" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div
              className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: 'rgba(30,94,255,0.1)', color: '#7AA3FF', border: '1px solid rgba(30,94,255,0.2)' }}
            >
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal-500 mr-2 live-dot" />
              Обновляется в реальном времени
            </div>
            <h2 className="section-title mb-3">Актуальные рынки</h2>
            <p className="text-gray-300 max-w-lg">
              Цена каждого контракта — это рыночная вероятность события, 
              сформированная коллективными прогнозами участников.
            </p>
          </div>
          <button className="btn-secondary flex items-center gap-2 w-max">
            Все рынки
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Market columns */}
        <div className="grid lg:grid-cols-3 gap-6">
          {markets.map((cat) => (
            <div key={cat.category}>
              {/* Category header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full" style={{ background: cat.categoryColor }} />
                <span className="text-white font-semibold text-sm">{cat.category}</span>
              </div>

              {/* Market cards */}
              <div className="space-y-3">
                {cat.items.map((item) => (
                  <div
                    key={item.title}
                    className="card cursor-pointer group hover:scale-[1.01] transition-all duration-200"
                  >
                    <p className="text-white text-sm font-semibold leading-snug mb-3 line-clamp-2">
                      {item.title}
                    </p>

                    {/* Sparkline */}
                    <div className="h-8 mb-3">
                      <MiniSparkline
                        points={item.points}
                        color={item.up ? cat.categoryColor : '#ef4444'}
                        up={item.up}
                      />
                    </div>

                    {/* Probability bar */}
                    <div className="probability-bar mb-2">
                      <div
                        className="probability-bar-fill"
                        style={{
                          width: `${item.probability}%`,
                          background: `linear-gradient(90deg, ${cat.categoryColor}, #2BC4B7)`,
                        }}
                      />
                    </div>

                    {/* Yes / Prob / No row */}
                    <div className="flex justify-between items-center mb-3 text-sm">
                      <div>
                        <div className="text-xs text-gray-400 mb-0.5">Да</div>
                        <div className="font-bold text-white">{item.yes}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-xs text-gray-400 mb-0.5">Вероятность</div>
                        <div className="font-bold" style={{ color: cat.categoryColor }}>{item.probability}%</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-gray-400 mb-0.5">Нет</div>
                        <div className="font-bold text-white">{item.no}</div>
                      </div>
                    </div>

                    {/* Volume + CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/5">
                      <span className="text-xs text-gray-400">Объём: {item.volume}</span>
                      <button
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                        style={{ background: `${cat.categoryColor}20`, color: cat.categoryColor }}
                      >
                        Торговать →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Explanation note */}
        <div
          className="mt-10 p-5 rounded-2xl flex items-start gap-4"
          style={{ background: 'rgba(43,196,183,0.05)', border: '1px solid rgba(43,196,183,0.15)' }}
        >
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(43,196,183,0.15)' }}>
            <span className="text-teal-400 text-sm">i</span>
          </div>
          <p className="text-gray-300 text-sm">
            <span className="text-white font-semibold">Как читать цены?</span>{' '}
            Цена ¢67 означает, что рынок оценивает вероятность «Да» в 67%. 
            Если событие происходит, контракт «Да» оплачивается по $1. 
            Таким образом, каждая ставка — это ваш обоснованный прогноз, а не случайность.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LiveMarkets;

