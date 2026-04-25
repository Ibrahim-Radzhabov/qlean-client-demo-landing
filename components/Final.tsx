'use client';

import { COMPANY } from '@/lib/constants';

export function Final() {
  const hasTelegram = COMPANY.telegram.trim().length > 0;

  return (
    <section className="relative py-14 sm:py-32 bg-[#262626] text-white overflow-hidden text-center flex flex-col items-center justify-center">
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] z-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/[0.03] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/[0.03] rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 z-0" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 reveal-section">
        {/* Small accent line */}
        <div className="w-12 h-1 bg-gradient-to-r from-accent to-gold rounded-full mx-auto mb-8 opacity-70" />

        <h2 className="text-[26px] sm:text-4xl md:text-5xl leading-snug font-bold mb-6 leading-tight text-white/90">
          Попробуйте один раз и оцените, насколько легче без уборки на себе
        </h2>

        <p className="text-lg sm:text-xl text-white/60 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
          Выберите удобный формат и рассчитайте стоимость заранее — без скрытых доплат и лишних звонков.
        </p>

        <div className="flex flex-col items-center justify-center gap-6 mb-12 sm:mb-20">
          <a
            href="#pricing"
            className="group inline-flex items-center justify-center gap-3 px-8 py-4 sm:px-10 sm:py-5 min-h-[52px] bg-accent w-full sm:w-auto text-center text-white rounded-2xl text-lg font-bold hover:bg-accent-light transition-all duration-300 shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 active:scale-[0.98]"
          >
            Рассчитать стоимость
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

          <div className="flex items-center gap-2 text-white/50 text-sm font-medium">
            <span>Или свяжитесь с нами в</span>
            <div className="flex gap-2 items-center">
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/[0.05] hover:border-white/[0.1]" aria-label="WhatsApp">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              {hasTelegram && (
                <a href={COMPANY.telegram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] hover:text-white flex items-center justify-center transition-all duration-300 border border-white/[0.05] hover:border-white/[0.1]" aria-label="Telegram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Trust badges */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-12 flex-col sm:flex-row text-white/70">
          <div className="flex items-center gap-3.5 group">
            <span className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.05] flex items-center justify-center text-lg">💰</span>
            <span className="font-medium text-sm text-left leading-tight text-white/70 group-hover:text-white transition-colors">Цена фиксируется<br/>заранее</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-white/10" />
          <div className="flex items-center gap-3.5 group">
            <span className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.05] flex items-center justify-center text-lg">🧼</span>
            <span className="font-medium text-sm text-left leading-tight text-white/70 group-hover:text-white transition-colors">Профессиональные<br/>средства включены</span>
          </div>
          <div className="hidden sm:block w-px h-8 bg-white/10" />
          <div className="flex items-center gap-3.5 group">
            <span className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/[0.05] flex items-center justify-center text-lg">💳</span>
            <span className="font-medium text-sm text-left leading-tight text-white/70 group-hover:text-white transition-colors">Оплата после<br/>уборки</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const hasTelegram = COMPANY.telegram.trim().length > 0;

  return (
    <footer id="contacts" className="bg-bg pt-20 pb-12 relative border-t border-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:grid md:grid-cols-12 gap-10 md:gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-4 lg:col-span-5 flex flex-col items-start order-1">
            <a href="#hero" className="flex items-center group transition-opacity hover:opacity-80 mb-5" aria-label="Qlean">
              <span className="text-[28px] font-extrabold tracking-[-0.04em] text-text leading-none">
                Qlean<span className="text-accent">.</span>
              </span>
            </a>
            <p className="text-muted/80 text-sm max-w-sm leading-relaxed">
              {COMPANY.tagline}
            </p>
          </div>

          {/* Navigation Col */}
          <div className="md:col-span-3 lg:col-span-3 order-3">
            <h4 className="font-semibold text-text mb-6 text-sm uppercase tracking-wider">Навигация</h4>
            <ul className="space-y-4">
              <li><a href="#hero" className="text-muted hover:text-accent transition-colors text-sm font-medium">Главная</a></li>
              <li><a href="#services" className="text-muted hover:text-accent transition-colors text-sm font-medium">Услуги</a></li>
              <li><a href="#pricing" className="text-muted hover:text-accent transition-colors text-sm font-medium">Калькулятор и цены</a></li>
              <li><a href="#trust" className="text-muted hover:text-accent transition-colors text-sm font-medium">Гарантия и отзывы</a></li>
            </ul>
          </div>

          {/* Contacts Col */}
          <div className="md:col-span-5 lg:col-span-4 text-left md:text-right flex flex-col items-start md:items-end order-2">
            <h4 className="font-semibold text-text mb-6 text-sm uppercase tracking-wider">Связь с нами</h4>
            <a href={"tel:" + COMPANY.phoneRaw} className="text-2xl sm:text-4xl font-bold text-text hover:text-accent transition-colors tracking-tight mb-3">
              {COMPANY.phone}
            </a>
            <p className="text-muted/80 text-sm mb-6">
              г. {COMPANY.city}, ежедневно с 9:00 до 21:00
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-2 justify-start md:justify-end">
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-2xl bg-surface hover:bg-accent hover:text-white flex items-center justify-center transition-all duration-300 group/icon border border-border/60 hover:border-transparent text-muted"
                aria-label="WhatsApp"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
              {hasTelegram && (
                <a
                  href={COMPANY.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-2xl bg-surface hover:bg-accent hover:text-white flex items-center justify-center transition-all duration-300 group/icon border border-border/60 hover:border-transparent text-muted"
                  aria-label="Telegram"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Legal Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end pt-8 border-t border-border/40 gap-6 text-xs text-muted/50 font-medium text-center md:text-left">
          <div className="flex flex-col gap-2 items-center md:items-start">
            <p suppressHydrationWarning>© {new Date().getFullYear()} Qlean. Все права защищены.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a href="/oferta" className="hover:text-muted/80 transition-colors">Договор оферты</a>
              <a href="/privacy" className="hover:text-muted/80 transition-colors">Политика конфиденциальности</a>
            </div>
          </div>
          
          {/* Subtle Legal Entity Info */}
          <div className="flex flex-col items-center md:items-end text-right">
            <span className="mb-1">{COMPANY.legal}</span>
            <span>{COMPANY.inn}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
