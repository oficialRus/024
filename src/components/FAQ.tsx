import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'Это законно?',
    a: 'Предсказательные рынки функционируют в правовой зоне, которая зависит от юрисдикции. Платформа не принимает ставки — она предоставляет инфраструктуру для торговли контрактами, основанными на публичных событиях. Рекомендуем уточнять применимое законодательство по месту вашего проживания.',
  },
  {
    q: 'Это азартные игры?',
    a: 'Нет. Предсказательные рынки — это финансовый инструмент для оценки вероятностей. В отличие от азартных игр, здесь нет «дома» с математическим преимуществом. Цены отражают агрегированный анализ участников, как на фондовой бирже. Успех определяется качеством вашего анализа.',
  },
  {
    q: 'Как рассчитываются вероятности?',
    a: 'Вероятность — это рыночная цена контракта «Да». Если контракт торгуется за ¢65, рынок оценивает вероятность «Да» в 65%. Цена меняется в реальном времени на основе реальных сделок между участниками — нет никакого алгоритма, устанавливающего «правильные» вероятности.',
  },
  {
    q: 'Как работает вывод средств?',
    a: 'Вывод осуществляется в криптовалюте (USDC, USDT, ETH, BTC). После подачи заявки средства поступают на ваш кошелёк в течение 24 часов. Минимальная сумма — $10. Комиссия — 0.5% или $1 (что больше).',
  },
  {
    q: 'Что происходит при спорном разрешении рынка?',
    a: 'Каждый рынок имеет чёткий критерий разрешения, сформулированный до открытия. При возникновении споров вопрос передаётся в независимый арбитражный комитет. Платформа публично публикует обоснование решения. В случае нарушения правил рынок аннулируется и средства возвращаются участникам.',
  },
  {
    q: 'Какие валюты поддерживаются?',
    a: 'Торговля ведётся в USDC (стейблкоин, привязанный к доллару). Для пополнения счёта принимаются USDC, USDT, ETH и BTC — они автоматически конвертируются. Поддержка фиатных валют находится в разработке.',
  },
];

const FAQ = () => {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4 relative">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(30,94,255,0.3), transparent)' }}
      />

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold mb-4"
            style={{ background: 'rgba(30,94,255,0.1)', color: '#7AA3FF', border: '1px solid rgba(30,94,255,0.2)' }}
          >
            Часто задаваемые вопросы
          </div>
          <h2 className="section-title mb-4">Ответы на главные вопросы</h2>
          <p className="section-subtitle mx-auto text-center">
            Если не нашли ответ — свяжитесь с нами через чат поддержки.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((item, i) => (
            <div
              key={i}
              className="rounded-2xl overflow-hidden transition-all duration-200"
              style={{
                background: open === i ? 'rgba(30,94,255,0.07)' : 'rgba(15,36,64,0.5)',
                border: `1px solid ${open === i ? 'rgba(30,94,255,0.3)' : 'rgba(255,255,255,0.06)'}`,
              }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-white font-semibold text-sm pr-4">{item.q}</span>
                <ChevronDown
                  size={18}
                  className="text-gray-400 flex-shrink-0 transition-transform duration-200"
                  style={{ transform: open === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                />
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-gray-300 text-sm leading-relaxed">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

