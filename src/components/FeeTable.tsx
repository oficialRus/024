const FeeTable = () => {
  const fees = [
    {
      type: 'Торговая комиссия',
      amount: '1%',
      description: 'Взимается при открытии позиции',
      note: 'С каждой сделки',
    },
    {
      type: 'Комиссия при урегулировании',
      amount: '0%',
      description: 'Урегулирование рынка — бесплатно',
      note: 'Никогда',
      highlight: true,
    },
    {
      type: 'Депозит',
      amount: '0%',
      description: 'Пополнение счёта без комиссий',
      note: 'Никогда',
      highlight: true,
    },
    {
      type: 'Вывод средств',
      amount: '0.5%',
      description: 'Или фиксированная: $1 (что больше)',
      note: 'При выводе',
    },
    {
      type: 'Скрытые комиссии',
      amount: '—',
      description: 'Не существует. Полная прозрачность.',
      note: 'Никогда',
      highlight: true,
    },
  ];

  return (
    <section id="fees" className="py-24 px-4 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(43,196,183,0.3), transparent)' }}
      />

      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(43,196,183,0.1)', color: '#2BC4B7', border: '1px solid rgba(43,196,183,0.2)' }}
          >
            Простая и честная структура
          </div>
          <h2 className="section-title mb-4">Никаких сюрпризов в комиссиях</h2>
          <p className="section-subtitle mx-auto text-center">
            Мы верим в прозрачность. Все комиссии указаны заранее, без мелкого шрифта.
          </p>
        </div>

        {/* Table */}
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          {/* Table header */}
          <div
            className="grid grid-cols-3 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <span>Тип</span>
            <span className="text-center">Размер</span>
            <span className="text-right">Когда</span>
          </div>

          {/* Rows */}
          {fees.map((fee, i) => (
            <div
              key={i}
              className="grid grid-cols-3 px-6 py-4 items-center border-t transition-colors hover:bg-white/[0.02]"
              style={{
                borderColor: 'rgba(255,255,255,0.05)',
                background: fee.highlight ? 'rgba(43,196,183,0.04)' : undefined,
              }}
            >
              <div>
                <div className="text-white text-sm font-medium">{fee.type}</div>
                <div className="text-gray-400 text-xs mt-0.5">{fee.description}</div>
              </div>
              <div className="text-center">
                <span
                  className="text-lg font-extrabold"
                  style={{ color: fee.highlight ? '#2BC4B7' : '#ffffff' }}
                >
                  {fee.amount}
                </span>
              </div>
              <div className="text-right">
                <span
                  className="text-xs px-2 py-1 rounded-md font-medium"
                  style={{
                    background: fee.highlight ? 'rgba(43,196,183,0.12)' : 'rgba(255,255,255,0.05)',
                    color: fee.highlight ? '#2BC4B7' : '#AAB3C5',
                  }}
                >
                  {fee.note}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="text-center text-gray-500 text-xs mt-5">
          * Комиссии могут меняться. Актуальная информация всегда доступна в разделе «Правила» перед каждой сделкой.
        </p>
      </div>
    </section>
  );
};

export default FeeTable;

