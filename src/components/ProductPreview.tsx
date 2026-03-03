const ProductPreview = () => {
  const portfolioItems = [
    { title: 'Биткоин $120k?', value: '+$48.20', positive: true },
    { title: 'ФРС снизит ставку?', value: '+$22.50', positive: true },
    { title: 'Победа Реала в ЛЧ?', value: '-$12.00', positive: false },
  ];

  const orderBook = [
    { price: '¢68', size: '450', type: 'ask' },
    { price: '¢67', size: '820', type: 'ask' },
    { price: '¢66', size: '1240', type: 'mid' },
    { price: '¢65', size: '960', type: 'bid' },
    { price: '¢64', size: '380', type: 'bid' },
  ];

  return (
    <section id="product" className="py-24 px-4 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(43,196,183,0.3), transparent)' }}
      />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(43,196,183,0.1)', color: '#2BC4B7', border: '1px solid rgba(43,196,183,0.2)' }}
          >
            Интерфейс платформы
          </div>
          <h2 className="section-title mb-4">Профессиональные инструменты. Интуитивный дизайн.</h2>
          <p className="section-subtitle mx-auto text-center">
            От исследования рынков до вывода прибыли — всё в едином интерфейсе.
          </p>
        </div>

        {/* Dashboard mockup */}
        <div
          className="rounded-3xl overflow-hidden"
          style={{ background: 'rgba(9,20,36,0.95)', border: '1px solid rgba(30,94,255,0.15)', boxShadow: '0 20px 80px rgba(0,0,0,0.6)' }}
        >
          {/* Top bar */}
          <div
            className="flex items-center gap-3 px-5 py-3 border-b"
            style={{ borderColor: 'rgba(255,255,255,0.05)' }}
          >
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <div className="w-3 h-3 rounded-full bg-green-500/60" />
            </div>
            <div
              className="flex-1 h-6 rounded-md flex items-center px-3 text-xs text-gray-500"
              style={{ background: 'rgba(255,255,255,0.03)', maxWidth: '240px', marginLeft: '8px' }}
            >
              predictx.io/markets
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-0">
            {/* Main chart area */}
            <div className="lg:col-span-2 p-5 border-r" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              {/* Market title */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-white font-semibold text-sm">ФРС снизит ставку в Q2 2026?</h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-teal-400 text-xs font-bold">67% вероятность</span>
                    <span className="text-gray-500 text-xs">Объём: $215K</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{ background: 'rgba(30,94,255,0.2)', color: '#7AA3FF', border: '1px solid rgba(30,94,255,0.3)' }}
                  >
                    Да ¢67
                  </button>
                  <button
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={{ background: 'rgba(239,68,68,0.1)', color: '#f87171', border: '1px solid rgba(239,68,68,0.2)' }}
                  >
                    Нет ¢33
                  </button>
                </div>
              </div>

              {/* Chart */}
              <div
                className="rounded-xl overflow-hidden mb-4"
                style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', height: '140px' }}
              >
                <svg viewBox="0 0 400 140" className="w-full h-full" preserveAspectRatio="none" fill="none">
                  {/* Grid lines */}
                  {[28, 56, 84, 112].map((y) => (
                    <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
                  ))}
                  {/* Area */}
                  <polygon
                    points="0,120 40,110 80,90 120,95 160,75 200,80 240,60 280,65 320,45 360,35 400,30 400,140 0,140"
                    fill="url(#chartGrad)"
                  />
                  {/* Line */}
                  <polyline
                    points="0,120 40,110 80,90 120,95 160,75 200,80 240,60 280,65 320,45 360,35 400,30"
                    stroke="#2BC4B7"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* Current dot */}
                  <circle cx="400" cy="30" r="4" fill="#2BC4B7" />
                  <circle cx="400" cy="30" r="8" fill="rgba(43,196,183,0.3)" />
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2BC4B7" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#2BC4B7" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: '24ч изменение', value: '+5.2%', color: '#2BC4B7' },
                  { label: 'Мин (7д)', value: '¢58', color: '#AAB3C5' },
                  { label: 'Макс (7д)', value: '¢71', color: '#AAB3C5' },
                  { label: 'Открытые позиции', value: '1 842', color: '#AAB3C5' },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <div className="text-gray-500 text-xs mb-1">{stat.label}</div>
                    <div className="font-bold text-sm" style={{ color: stat.color }}>{stat.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right sidebar */}
            <div className="p-5 space-y-5">
              {/* Order book */}
              <div>
                <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Книга ордеров</h4>
                <div className="space-y-1">
                  {orderBook.map((order, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-1 px-2 rounded" style={{ background: order.type === 'ask' ? 'rgba(239,68,68,0.05)' : order.type === 'bid' ? 'rgba(34,197,94,0.05)' : 'rgba(255,255,255,0.03)' }}>
                      <span style={{ color: order.type === 'ask' ? '#f87171' : order.type === 'bid' ? '#4ade80' : '#AAB3C5' }}>{order.price}</span>
                      <span className="text-gray-500">{order.size}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Портфель</h4>
                  <span className="text-teal-400 text-xs font-bold">+$58.70</span>
                </div>
                <div className="space-y-2">
                  {portfolioItems.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-2 px-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
                      <span className="text-gray-300 truncate flex-1">{item.title}</span>
                      <span className={`ml-2 font-bold ${item.positive ? 'text-teal-400' : 'text-red-400'}`}>{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Balance */}
              <div
                className="rounded-xl p-4"
                style={{ background: 'linear-gradient(135deg, rgba(30,94,255,0.1), rgba(43,196,183,0.08))', border: '1px solid rgba(30,94,255,0.2)' }}
              >
                <div className="text-xs text-gray-400 mb-1">Баланс</div>
                <div className="text-xl font-bold text-white mb-1">$1,248.50</div>
                <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Вывести →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Journey steps */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-12">
          {[
            { step: '→', label: 'Лендинг' },
            { step: '→', label: 'Изучить рынок' },
            { step: '→', label: 'Совершить сделку' },
            { step: '→', label: 'Отследить портфель' },
            { step: '✓', label: 'Вывести прибыль' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="text-gray-500 text-lg mb-1">{item.step}</div>
              <div
                className="text-xs px-3 py-2 rounded-lg font-medium"
                style={{ background: i === 4 ? 'rgba(43,196,183,0.1)' : 'rgba(255,255,255,0.04)', color: i === 4 ? '#2BC4B7' : '#AAB3C5' }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductPreview;
