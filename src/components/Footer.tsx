import { TrendingUp } from 'lucide-react';

const Footer = () => {
  const links = {
    'Платформа': ['Рынки', 'Как это работает', 'Комиссии', 'API'],
    'Компания': ['О нас', 'Блог', 'Карьера', 'Пресс-центр'],
    'Поддержка': ['Центр помощи', 'Связаться с нами', 'Сообщить об ошибке', 'Статус системы'],
    'Правовое': ['Условия использования', 'Политика конфиденциальности', 'Правила маркетплейса'],
  };

  return (
    <footer className="pt-16 pb-8 px-4 relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #1E5EFF, #2BC4B7)' }}>
                <TrendingUp size={18} className="text-white" />
              </div>
              <span className="text-white font-bold text-lg tracking-tight">
                Predict<span className="text-gradient">X</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Предсказательный рынок нового поколения для русскоязычной аудитории.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-white text-sm font-semibold mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-400 text-sm hover:text-gray-200 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p className="text-gray-500 text-xs">
            © 2026 PredictX. Предсказательная торговля несёт риски. Не является финансовой консультацией.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-500 live-dot" />
              <span className="text-gray-500 text-xs">Все системы работают</span>
            </div>
            <span className="text-gray-600 text-xs">v2.4.1</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

