import { Shield, Activity, Users } from 'lucide-react';

const stats = [
  { label: 'Участников', value: '28 500+', icon: Users, color: '#1E5EFF' },
  { label: 'Торговый объём', value: '$4.2M+', icon: Activity, color: '#2BC4B7' },
  { label: 'Аптайм системы', value: '99.97%', icon: Shield, color: '#1E5EFF' },
  { label: 'Рынков создано', value: '1 200+', icon: Activity, color: '#2BC4B7' },
];

const testimonials = [
  {
    text: 'Впервые вижу платформу, где цены действительно отражают реальную вероятность. Зарабатываю на анализе политических событий.',
    author: 'Александр М.',
    role: 'Политический аналитик',
    avatar: 'АМ',
  },
  {
    text: 'Использую PredictX как дополнительный индикатор в своей торговле. Точность прогнозов рынка впечатляет.',
    author: 'Дмитрий К.',
    role: 'Финансовый трейдер',
    avatar: 'ДК',
  },
  {
    text: 'Наконец-то платформа, где можно реально монетизировать свою экспертизу в спорте. Не ставки, а аналитика.',
    author: 'Сергей Р.',
    role: 'Спортивный комментатор',
    avatar: 'СР',
  },
];

const TrustSection = () => {
  return (
    <section id="trust" className="py-24 px-4 relative overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(30,94,255,0.3), transparent)' }}
      />
      <div className="absolute inset-0 bg-hero-glow opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(30,94,255,0.1)', color: '#7AA3FF', border: '1px solid rgba(30,94,255,0.2)' }}
          >
            Надёжность и прозрачность
          </div>
          <h2 className="section-title mb-4">Доверие строится на данных</h2>
          <p className="section-subtitle mx-auto text-center">
            Никаких обещаний. Только реальные цифры, проверяемая история сделок и прозрачная инфраструктура.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} className="card text-center">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${s.color}15` }}
                >
                  <Icon size={22} style={{ color: s.color }} />
                </div>
                <div className="text-3xl font-extrabold text-white mb-1">{s.value}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            );
          })}
        </div>

        {/* Security practices */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {[
            {
              title: 'Безопасность средств',
              items: ['Холодное хранилище криптоактивов', 'Многофакторная аутентификация', 'Страховой фонд 5% от объёма'],
              color: '#1E5EFF',
            },
            {
              title: 'Прозрачность рынков',
              items: ['Публичный журнал всех сделок', 'Открытая история разрешений', 'Аудит смарт-контрактов'],
              color: '#2BC4B7',
            },
            {
              title: 'Нейтральная позиция',
              items: ['Платформа не занимает позиций', 'Независимые оракулы данных', 'Арбитражный комитет споров'],
              color: '#1E5EFF',
            },
          ].map((block, i) => (
            <div key={i} className="card">
              <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: block.color }} />
                {block.title}
              </h3>
              <ul className="space-y-2.5">
                {block.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                    <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: block.color }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="card">
              <p className="text-gray-300 text-sm leading-relaxed mb-5 italic">«{t.text}»</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1E5EFF, #2BC4B7)' }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.author}</div>
                  <div className="text-gray-400 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;

