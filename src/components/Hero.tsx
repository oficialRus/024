import { ArrowRight, Play, Users, BarChart3, Shield } from 'lucide-react';

// Mini animated SVG chart
const MiniChart = ({ color = '#1E5EFF', up = true }: { color?: string; up?: boolean }) => (
  <svg viewBox="0 0 80 40" className="w-full h-full" fill="none">
    {up ? (
      <polyline
        points="0,35 15,28 25,30 35,20 45,22 55,12 65,8 80,5"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="chart-line"
      />
    ) : (
      <polyline
        points="0,8 15,12 25,10 35,20 45,18 55,28 65,32 80,35"
        stroke="#ef4444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="chart-line"
      />
    )}
    <defs>
      <linearGradient id={`grad${up ? 'up' : 'dn'}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={up ? color : '#ef4444'} stopOpacity="0.3" />
        <stop offset="100%" stopColor={up ? color : '#ef4444'} stopOpacity="0" />
      </linearGradient>
    </defs>
    {up ? (
      <polygon
        points="0,35 15,28 25,30 35,20 45,22 55,12 65,8 80,5 80,40 0,40"
        fill={`url(#gradup)`}
      />
    ) : (
      <polygon
        points="0,8 15,12 25,10 35,20 45,18 55,28 65,32 80,35 80,0 0,0"
        fill="url(#graddn)"
      />
    )}
  </svg>
);

// Market card in hero
const HeroMarketCard = ({
  title,
  probability,
  yes,
  no,
  category,
  up,
  delay = 0,
}: {
  title: string;
  probability: number;
  yes: string;
  no: string;
  category: string;
  up?: boolean;
  delay?: number;
}) => (
  <div
    className="card animate-float rounded-2xl p-4 w-64 flex-shrink-0"
    style={{ animationDelay: `${delay}s` }}
  >
    <div className="flex items-center justify-between mb-2">
      <span
        className="text-xs px-2 py-0.5 rounded-full font-medium"
        style={{ background: 'rgba(30,94,255,0.15)', color: '#7AA3FF' }}
      >
        {category}
      </span>
      <div className="flex items-center gap-1">
        <div className="w-1.5 h-1.5 rounded-full bg-teal-500 live-dot" />
        <span className="text-xs text-gray-400">Live</span>
      </div>
    </div>
    <p className="text-white text-sm font-semibold leading-tight mb-3">{title}</p>
    <div className="h-10 mb-3">
      <MiniChart color="#2BC4B7" up={up} />
    </div>
    <div className="probability-bar mb-2">
      <div className="probability-bar-fill" style={{ width: `${probability}%` }} />
    </div>
    <div className="flex justify-between items-center">
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-0.5">Да</div>
        <div className="text-sm font-bold text-white">{yes}</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-0.5">Вероятность</div>
        <div className="text-sm font-bold text-gradient">{probability}%</div>
      </div>
      <div className="text-center">
        <div className="text-xs text-gray-400 mb-0.5">Нет</div>
        <div className="text-sm font-bold text-white">{no}</div>
      </div>
    </div>
  </div>
);

const Hero = () => {
  const markets = [
    {
      title: 'ФРС снизит ставку в Q2 2026?',
      probability: 67,
      yes: '¢67',
      no: '¢33',
      category: 'Экономика',
      up: true,
      delay: 0,
    },
    {
      title: 'Биткоин достигнет $120k к концу 2026?',
      probability: 54,
      yes: '¢54',
      no: '¢46',
      category: 'Крипто',
      up: true,
      delay: 1,
    },
    {
      title: 'Победитель ЧМ по футболу 2026: Бразилия?',
      probability: 31,
      yes: '¢31',
      no: '¢69',
      category: 'Спорт',
      up: false,
      delay: 2,
    },
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 pb-16 px-4">
      {/* Background effects */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(43,196,183,0.08) 0%, transparent 70%)' }} />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(30,94,255,0.1) 0%, transparent 70%)' }} />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(30,94,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(30,94,255,0.5) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 text-xs font-medium"
              style={{ background: 'rgba(30,94,255,0.1)', border: '1px solid rgba(30,94,255,0.3)', color: '#7AA3FF' }}>
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 live-dot" />
              Платформа предсказательных рынков нового поколения
            </div>

            {/* Main headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Торгуйте{' '}
              <span className="text-gradient">вероятностями</span>,{' '}
              а не удачей
            </h1>

            {/* Subheadline */}
            <p className="text-gray-300 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl lg:max-w-none">
              Прогнозируйте исходы реальных событий в политике, экономике и спорте. 
              Цены формируются рынком — здесь говорит коллективный интеллект.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <button className="btn-primary text-base px-8 py-3.5 gap-2">
                Начать торговлю
                <ArrowRight size={18} />
              </button>
              <button className="btn-secondary text-base px-8 py-3.5 gap-2">
                <Play size={16} />
                Как это работает
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-2">
                <Users size={16} className="text-teal-500" />
                <span className="text-gray-400 text-sm">
                  <span className="text-white font-semibold">28 500+</span> участников
                </span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 size={16} className="text-blue-400" />
                <span className="text-gray-400 text-sm">
                  Объём{' '}
                  <span className="text-white font-semibold">$4.2M+</span>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-teal-500" />
                <span className="text-gray-400 text-sm">
                  <span className="text-white font-semibold">100%</span> прозрачность
                </span>
              </div>
            </div>
          </div>

          {/* Right: Market cards */}
          <div className="relative flex flex-col gap-3 items-center lg:items-end">
            <div className="flex flex-col gap-3 w-full max-w-sm">
              {markets.map((m) => (
                <HeroMarketCard key={m.title} {...m} />
              ))}
            </div>

            {/* Dashboard preview overlay */}
            <div
              className="absolute -bottom-8 -left-8 w-48 h-28 rounded-2xl p-3 hidden lg:block"
              style={{ background: 'rgba(15,36,64,0.85)', border: '1px solid rgba(43,196,183,0.2)', backdropFilter: 'blur(12px)' }}
            >
              <div className="text-xs text-gray-400 mb-1">Портфель</div>
              <div className="text-xl font-bold text-white">$1,248.50</div>
              <div className="text-xs text-teal-400 flex items-center gap-1 mt-1">
                ↑ +$142.30 сегодня
              </div>
              <div className="h-8 mt-2">
                <MiniChart color="#2BC4B7" up={true} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-gray-400">Листайте вниз</span>
        <div className="w-5 h-8 rounded-full border border-gray-600 flex items-start justify-center p-1">
          <div className="w-1 h-2 bg-gray-500 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;

