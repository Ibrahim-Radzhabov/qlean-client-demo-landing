'use client';

import { REVIEWS, STEPS, GUARANTEES } from '@/lib/constants';

export default function Trust() {
  return (
    <section id="trust" className="py-28 bg-surface overflow-hidden relative">
      {/* Top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-20 reveal-section">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-border text-sm text-muted font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
            Безопасность и доверие
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 heading-accent leading-tight">
            Проверенные клинеры, <span className="text-gradient-accent italic">страховка</span> имущества и гарантия результата
          </h2>
          <p className="text-[17px] text-muted max-w-2xl mx-auto leading-relaxed">
            Вы всегда понимаете, кто к вам приедет, что входит в уборку и можете быть спокойны за свои вещи.
          </p>
        </div>

        {/* Guarantees */}
        <div className="grid md:grid-cols-3 gap-6 mb-28 reveal-section">
          {GUARANTEES.map((item, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-6 sm:p-9 border border-border/80 shadow-premium hover:shadow-premium-lg transition-all duration-500 card-hover overflow-hidden"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/[0.03] to-gold/[0.02] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon with decorative background */}
              <div className="relative mb-7">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-500 relative z-10">
                  {item.icon}
                </div>
                <div className="absolute -top-2 -left-2 w-20 h-20 rounded-full bg-gold/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              <h3 className="text-xl font-bold text-text mb-3 relative z-10 group-hover:text-accent transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-muted leading-relaxed relative z-10">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Aggregate Reviews section */}
        <div className="flex flex-col items-center justify-center mb-16 reveal-section text-center">
          <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white border border-border/80 shadow-sm rounded-full mb-6 relative group overflow-hidden">
            <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex gap-1 relative z-10">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-gold text-[17px]">★</span>
              ))}
            </div>
            <div className="w-px h-4 bg-border relative z-10" />
            <div className="flex items-baseline gap-1.5 relative z-10">
              <span className="text-[16px] font-bold text-text">4.9</span>
              <span className="text-[14px] text-muted font-medium">/ 342 отзыва</span>
            </div>
          </div>
          <h3 className="text-3xl sm:text-4xl font-bold heading-accent tracking-tight">
            Они уже делегировали уборку
          </h3>
        </div>

        {/* Reviews Horizontal Scroll Carousel */}
        <div id="reviews" className="relative mb-28 reveal-section">
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 snap-x snap-mandatory hide-scroll">
            {REVIEWS.map((review) => (
              <div
                key={review.id}
                className="flex-none w-[85vw] sm:w-[420px] snap-center bg-white rounded-3xl p-6 sm:p-9 border border-border/60 shadow-premium hover:shadow-premium-lg transition-all duration-400 group"
              >
                <div className="flex items-center gap-4 mb-7">
                  <div className="relative">
                    <img
                      src={review.avatar}
                      alt={review.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-surface group-hover:border-accent/30 transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-accent text-white flex items-center justify-center">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-text text-lg">{review.name}, {review.age}</h4>
                    <p className="text-accent text-sm font-medium">{review.role}</p>
                  </div>
                </div>

                <div className="relative mb-7">
                  <svg className="absolute -top-2 -left-1 w-8 h-8 text-accent/10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-text/75 text-[17px] leading-relaxed pl-4">
                    {review.text}
                  </p>
                </div>

                <div className="pt-6 border-t border-border/50 flex items-center justify-between">
                  <div className="flex gap-0.5 text-gold text-sm">
                    {[...Array(review.rating)].map((_, i) => <span key={i}>★</span>)}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/8 px-3.5 py-1.5 rounded-full">
                    {review.stat}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center relative z-20">
            <a href="#reviews" className="inline-flex items-center gap-2 text-[15px] font-bold text-accent hover:text-accent-dark transition-colors group">
              Смотреть все 342 отзыва
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>

          {/* Gradient fade edges */}
          <div className="hidden sm:block absolute top-0 bottom-8 left-0 w-20 bg-gradient-to-r from-surface to-transparent pointer-events-none" />
          <div className="hidden sm:block absolute top-0 bottom-8 right-0 w-20 bg-gradient-to-l from-surface to-transparent pointer-events-none" />
        </div>

        {/* How we work steps */}
        <div className="reveal-section relative">
          <div className="bg-text rounded-[2.5rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/[0.08] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-gold/[0.06] rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3" />

            <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-center text-white relative z-10 heading-accent">
              Как мы работаем
            </h3>
            <p className="text-white/50 text-center mb-14 text-lg relative z-10">
              Четыре простых шага — без лишних звонков и согласований
            </p>

            <div className="flex flex-col lg:grid lg:grid-cols-4 gap-10 lg:gap-6 relative z-10">
              {STEPS.map((step, index) => (
                <div key={index} className="relative group">
                  {/* Connector line for desktop */}
                  {index < STEPS.length - 1 && (
                    <>
                      {/* Desktop horizontal line */}
                      <div className="hidden lg:block absolute top-7 left-[56px] right-0 h-px">
                        <div className="w-full h-full bg-gradient-to-r from-white/20 to-white/5" />
                      </div>
                      {/* Mobile vertical line */}
                      <div className="lg:hidden absolute top-[56px] left-[27px] bottom-[-40px] w-px">
                        <div className="w-full h-full bg-gradient-to-b from-white/20 to-transparent" />
                      </div>
                    </>
                  )}

                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-dark text-white flex items-center justify-center text-xl font-bold relative shadow-lg shadow-accent/40">
                      {step.number}
                    </div>
                    <div className="lg:hidden flex-1 h-px bg-white/10" />
                  </div>
                  <h4 className="text-lg font-bold mb-2 text-white group-hover:text-gold transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-white/50 text-[15px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Soft CTA bridge */}
        <div className="mt-20 sm:mt-24 text-center reveal-section">
          <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-text heading-accent tracking-tight">
            Готовы делегировать заботы о доме?
          </h3>
          <p className="text-[17px] text-muted mb-8 max-w-xl mx-auto leading-relaxed">
            Соберите свою уборку в калькуляторе ниже и узнайте точную стоимость.
          </p>
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-4 bg-accent text-white font-bold rounded-[1rem] shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 hover:bg-accent-dark transition-all duration-400"
          >
            Рассчитать стоимость за 2 минуты
          </a>
        </div>

      </div>
    </section>
  );
}
