'use client';

import { SERVICES, Service } from '@/lib/constants';
import BeforeAfter from './BeforeAfter';

const CARD_GRADIENTS: Record<string, string> = {
  general: 'from-accent/[0.06] via-transparent to-gold/[0.04]',
  regular: 'from-accent/[0.04] via-transparent to-accent/[0.02]',
  renovation: 'from-gold/[0.08] via-transparent to-gold/[0.03]',
  office: 'from-surface via-transparent to-accent/[0.03]',
};

const CARD_HOVER_ACCENTS: Record<string, string> = {
  general: 'group-hover:border-accent/30 group-hover:shadow-glow-accent',
  regular: 'group-hover:border-accent/25',
  renovation: 'group-hover:border-gold/30 group-hover:shadow-glow-gold',
  office: 'group-hover:border-accent/20',
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <div
      className={`group relative bg-white border border-border/60 rounded-[2rem] overflow-hidden transition-all duration-500 flex flex-col hover:-translate-y-1 shadow-sm hover:shadow-premium-lg ring-1 ring-transparent hover:ring-accent/10 ${service.gridClass} ${CARD_HOVER_ACCENTS[service.id] || ''}`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Background gradient overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${CARD_GRADIENTS[service.id] || ''} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />

      {/* Decorative corner accent */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-accent/[0.05] to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <div className="relative z-10 p-7 sm:p-9 flex flex-col h-full">
        {(service.mediaType === 'before-after' || service.mediaType === 'image') && (
          <div className="mb-6 overflow-hidden rounded-2xl border border-border/60 bg-surface shadow-sm">
            {service.mediaType === 'before-after' && service.mediaBeforeSrc && service.mediaAfterSrc ? (
              <BeforeAfter
                beforeSrc={encodeURI(service.mediaBeforeSrc)}
                afterSrc={encodeURI(service.mediaAfterSrc)}
                alt={service.mediaAlt}
              />
            ) : service.mediaSrc ? (
              <div className="aspect-[16/10]">
                <img
                  src={encodeURI(service.mediaSrc)}
                  alt={service.mediaAlt}
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            ) : null}
          </div>
        )}

        <div className="flex items-start justify-between mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-surface to-surface-dark flex items-center justify-center text-2xl shadow-sm group-hover:shadow-md group-hover:scale-110 group-hover:from-accent/10 group-hover:to-accent/5 transition-all duration-500">
            {service.icon}
          </div>
          {service.id === 'renovation' && (
            <span className="hidden sm:inline-block px-3.5 py-1.5 bg-gradient-to-r from-gold/15 to-gold/10 text-gold-dark text-[11px] font-bold rounded-full uppercase tracking-wider border border-gold/20">
              Спецзаказ
            </span>
          )}
          {service.id === 'general' && (
            <span className="hidden sm:inline-block px-3.5 py-1.5 bg-gradient-to-r from-accent/10 to-accent/5 text-accent text-[11px] font-bold rounded-full uppercase tracking-wider border border-accent/15">
              Популярное
            </span>
          )}
        </div>

        <h3 className="text-xl sm:text-2xl font-bold mb-3 heading-accent text-text group-hover:text-accent transition-colors duration-300">
          {service.title}
        </h3>

        <p className="text-text font-medium mb-3 text-[15px] leading-relaxed">
          {service.benefit}
        </p>
        
        <p className="text-muted text-[14px] leading-relaxed mb-8">
          {service.description}
        </p>

        <div className="mt-auto pt-6 border-t border-border/50 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] text-muted uppercase tracking-wider font-semibold">стоимость</span>
            <div className="flex items-baseline mt-0.5">
              <span className="text-muted font-medium mr-1.5">от</span>
              <span className="text-xl sm:text-2xl font-bold text-text">{service.basePrice.toLocaleString('ru-RU')} ₽</span>
            </div>
          </div>
          <a
            href="#pricing"
            className="flex-1 sm:flex-none text-center px-6 py-3 bg-surface text-text hover:bg-accent hover:text-white border border-border/60 hover:border-transparent rounded-xl text-sm font-bold transition-all duration-300 shadow-sm whitespace-nowrap"
          >
            Рассчитать стоимость
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-28 bg-bg relative noise-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center md:text-left mb-16 reveal-section">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-surface rounded-full border border-border text-sm text-muted font-medium mb-6">
            <span>🧹</span>
            4 формата на выбор
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 heading-accent leading-tight">
            Уборка под любую <span className="text-gradient-accent italic">задачу</span>
          </h2>
          <p className="text-lg text-muted max-w-2xl leading-relaxed">
            Выберите услугу или соберите свою. Каждый формат можно настроить под ваши потребности в калькуляторе ниже.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 auto-rows-[minmax(0,auto)] reveal-section">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
