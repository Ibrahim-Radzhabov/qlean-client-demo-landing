'use client';

import { useState } from 'react';
import { PRICING, CTA_TEXTS, COMPANY } from '@/lib/constants';
import { calculatePrice } from '@/lib/pricing';

export default function Pricing() {
  const [config, setConfig] = useState({
    type: 'apartment',
    rooms: '1',
    extras: [] as string[],
  });

  const [date, setDate] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const price = calculatePrice(config);
  const minDate = new Date().toISOString().split('T')[0];

  const toggleExtra = (id: string) => {
    setConfig(prev => ({
      ...prev,
      extras: prev.extras.includes(id)
        ? prev.extras.filter(e => e !== id)
        : [...prev.extras, id]
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!phone || isSubmitting) return;

    setIsSubmitting(true);
    const typeLabel = PRICING.types.find((item) => item.id === config.type)?.label ?? config.type;
    const roomsLabel = PRICING.rooms.find((item) => item.id === config.rooms)?.label ?? config.rooms;
    const extrasLabel = config.extras
      .map((id) => PRICING.extras.find((item) => item.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const message = [
      'Новая заявка с сайта',
      `Телефон: ${phone}`,
      `Тип: ${typeLabel}`,
      config.type !== 'office' ? `Комнаты: ${roomsLabel}` : null,
      extrasLabel ? `Дополнительно: ${extrasLabel}` : 'Дополнительно: нет',
      date ? `Дата: ${date}` : 'Дата: не указана',
      `Стоимость: ${price.toLocaleString('ru-RU')} ₽`,
    ]
      .filter(Boolean)
      .join('\n');

    const whatsappBase = COMPANY.whatsapp.split('?')[0];
    const whatsappUrl = `${whatsappBase}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setStep(2);
    setIsSubmitting(false);
  };

  const getCtaText = () => {
    if (step === 2) return CTA_TEXTS[3];
    if (step === 1) return phone ? CTA_TEXTS[3] : CTA_TEXTS[2];
    return CTA_TEXTS[0];
  };

  return (
    <section id="pricing" className="py-28 bg-bg relative noise-overlay">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center mb-16 reveal-section">
          <div className="inline-flex items-center justify-center gap-2 px-4 py-1.5 bg-surface rounded-full border border-border text-sm text-muted font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Быстрый расчет
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 heading-accent leading-tight">
            Соберите свою уборку за 1 минуту
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto leading-relaxed">
            Выберите параметры помещения. Финальная цена фиксируется до приезда клинера.
          </p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-premium-lg border border-border/60 overflow-hidden reveal-section">

          <div className="grid md:grid-cols-[1fr_320px]">
            {/* Left: Constructor Form */}
            <div className="p-5 sm:p-10 border-b md:border-b-0 md:border-r border-border/60">

              {step === 0 && (
                <div className="space-y-8 sm:space-y-10 animate-fade-in-up">
                  {/* Type */}
                  <div>
                    <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">1</span>
                      Тип помещения
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {PRICING.types.map(t => (
                        <button
                          key={t.id}
                          onClick={() => setConfig(prev => ({...prev, type: t.id}))}
                          className={`group/type flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl border-2 transition-all duration-300 ${
                            config.type === t.id
                              ? 'border-accent bg-accent/5 text-accent shadow-sm shadow-accent/10'
                              : 'border-border/50 text-text/50 hover:border-accent/30 hover:bg-surface/50'
                          }`}
                        >
                          <span className={`text-2xl mb-2.5 transition-transform duration-300 ${config.type === t.id ? 'scale-110' : 'group-hover/type:scale-110'}`}>{t.icon}</span>
                          <span className="text-[11px] font-bold uppercase tracking-wider">{t.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Rooms/Size */}
                  {config.type !== 'office' && (
                    <div>
                      <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                        <span className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">2</span>
                        Количество комнат
                      </h3>
                      <div className="bg-surface p-1.5 rounded-2xl flex gap-1.5 overflow-x-auto hide-scroll">
                        {PRICING.rooms.map(r => (
                          <button
                            key={r.id}
                            onClick={() => setConfig(prev => ({...prev, rooms: r.id}))}
                            className={`flex-1 min-w-[80px] py-3.5 px-4 rounded-xl text-sm font-bold transition-all duration-300 ${
                              config.rooms === r.id
                                ? 'bg-white shadow-premium text-text'
                                : 'text-muted hover:text-text hover:bg-white/50'
                            }`}
                          >
                            {r.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extras */}
                  <div>
                    <h3 className="text-lg font-bold mb-5 flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center text-xs font-bold">3</span>
                      Дополнительно
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {PRICING.extras.map(e => (
                        <button
                          key={e.id}
                          onClick={() => toggleExtra(e.id)}
                          className={`group/extra flex items-center gap-2 px-4 py-2.5 rounded-full border-2 transition-all duration-300 ${
                            config.extras.includes(e.id)
                              ? 'border-accent bg-accent/5 text-accent shadow-sm shadow-accent/10'
                              : 'border-border/60 text-text/60 hover:border-accent/30 hover:bg-surface/50'
                          }`}
                        >
                          <span className={`transition-transform duration-300 ${config.extras.includes(e.id) ? 'scale-110' : 'group-hover/extra:scale-110'}`}>{e.icon}</span>
                          <span className="font-semibold text-sm">{e.label}</span>
                          <span className="text-xs opacity-50 ml-0.5 font-medium">+{e.price} ₽</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Contact Form */}
              {step === 1 && (
                <div className="space-y-8 animate-fade-in-up h-full flex flex-col justify-center">
                  <div>
                    <button
                      onClick={() => setStep(0)}
                      className="text-muted text-sm font-semibold hover:text-accent flex items-center gap-1.5 mb-8 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                      </svg>
                      Назад к параметрам
                    </button>
                    <h3 className="text-2xl font-bold mb-2 heading-accent">Последний шаг</h3>
                    <p className="text-muted leading-relaxed">Оставьте телефон для связи. Мы перезвоним в течение 5 минут для подтверждения.</p>
                  </div>

                  <form id="orderForm" onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-bold text-text/70 mb-2.5">Ваш телефон</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+7 (999) 000-00-00"
                        className="w-full px-5 py-4 bg-surface border-2 border-border/60 rounded-2xl focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-lg font-semibold placeholder:text-muted/50"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-text/70 mb-2.5">Когда приехать? <span className="text-muted font-normal">(опционально)</span></label>
                      <input
                        type="date"
                        value={date}
                        min={minDate}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-5 py-4 bg-surface border-2 border-border/60 rounded-2xl focus:outline-none focus:border-accent focus:ring-4 focus:ring-accent/10 transition-all text-lg text-text/80"
                      />
                    </div>
                  </form>
                </div>
              )}

              {/* Step 2: Success */}
              {step === 2 && (
                <div className="animate-fade-in-up h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-accent to-accent-dark text-white rounded-3xl flex items-center justify-center text-3xl mb-7 shadow-lg shadow-accent/30">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="text-3xl font-bold mb-4 heading-accent">Заявка отправлена</h3>
                  <p className="text-lg text-muted mb-1">
                    Мы получили ваш номер для связи
                  </p>
                  <p className="text-lg font-bold text-text mb-2">{phone}</p>
                  <p className="text-muted text-sm">
                    Спасибо, что доверяете нам свой дом.
                  </p>
                  <button
                    onClick={() => {setStep(0); setPhone(''); setDate('');}}
                    className="mt-8 px-6 py-2.5 border-2 border-border rounded-full text-sm font-bold text-muted hover:text-accent hover:border-accent/30 hover:bg-surface transition-all"
                  >
                    Новый расчёт
                  </button>
                </div>
              )}

            </div>

            {/* Right: Price Summary */}
            <div className="bg-[#2A2A2A] p-6 sm:p-10 flex flex-col justify-between text-white relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.12] pointer-events-none">
                <img
                  src="/images/pricing-flatlay.jpeg"
                  alt=""
                  className="h-full w-full object-cover"
                  aria-hidden="true"
                  draggable={false}
                />
              </div>
              <div className="absolute inset-0 bg-[#2A2A2A]/80" />

              {/* Decorative orbs */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gold/[0.06] rounded-full blur-[60px] -translate-y-1/3 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/[0.08] rounded-full blur-[40px] translate-y-1/3 -translate-x-1/4" />

              <div className="relative z-10">
                <p className="text-white/70 font-bold tracking-wider uppercase text-[12px] mb-5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                  Итоговая стоимость
                </p>
                <div className="flex items-baseline gap-2 mb-10">
                  <span className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
                    {price.toLocaleString('ru-RU')}
                  </span>
                  <span className="text-gold text-2xl font-bold">₽</span>
                </div>

                <div className="mb-4 text-white/60 uppercase tracking-widest text-[11px] font-bold">Из чего складывается цена</div>
                <div className="space-y-3 mb-10 bg-black/20 rounded-2xl p-4 border border-white/5">
                  <div className="flex justify-between text-white/90 text-[15px] font-medium">
                    <span>{PRICING.types.find(t => t.id === config.type)?.label}</span>
                    <span className="font-medium">База</span>
                  </div>
                  {config.type !== 'office' && (
                    <div className="flex justify-between text-white/90 text-[15px] font-medium">
                      <span>{PRICING.rooms.find(r => r.id === config.rooms)?.label}</span>
                      <span className="font-medium">Включено</span>
                    </div>
                  )}
                  {config.extras.length > 0 && (
                    <div className="w-full h-px bg-white/10 my-2" />
                  )}
                  {config.extras.map(eId => {
                    const extra = PRICING.extras.find(e => e.id === eId);
                    if (!extra) return null;
                    return (
                      <div key={eId} className="flex justify-between text-white/80 text-sm font-medium">
                        <span className="flex items-center gap-2">{extra.icon} {extra.label}</span>
                        <span className="text-gold-light">+{extra.price} ₽</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="relative z-10 w-full space-y-4">
                {step === 0 ? (
                  <button
                    onClick={() => setStep(1)}
                    className="w-full bg-accent text-white py-4 sm:py-[18px] min-h-[56px] rounded-2xl font-bold text-lg hover:bg-accent-light transition-all duration-300 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-[1.02] active:scale-[0.98] btn-shine"
                  >
                    {getCtaText()}
                  </button>
                ) : step === 1 ? (
                  <button
                    type="submit"
                    form="orderForm"
                    disabled={!phone || isSubmitting}
                    className="w-full bg-accent text-white py-4 sm:py-[18px] min-h-[56px] rounded-2xl font-bold text-lg hover:bg-accent-light transition-all disabled:opacity-40 disabled:hover:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  >
                    {isSubmitting ? 'Отправляем...' : getCtaText()}
                  </button>
                ) : null}

                {step !== 2 && (
                  <p className="text-center text-white/30 text-xs font-medium">
                    Оплата производится по факту выполненных работ
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
