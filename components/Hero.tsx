'use client';

import { HERO, COMPANY } from '@/lib/constants';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] items-center overflow-hidden bg-bg pt-24 pb-16"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-surface via-bg to-bg" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div className="space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-3.5 sm:gap-4 rounded-full border border-border bg-white px-4 py-2 sm:px-5 sm:py-2.5 text-left shadow-sm mx-auto lg:mx-0">
              <span className="text-[12px] sm:text-[13px] font-semibold text-text tracking-tight">
                {HERO.slogan}
              </span>
              <div className="h-4 w-px bg-border/80" />
              <span className="whitespace-nowrap text-[12px] sm:text-[13px] font-medium text-muted/80">
                {HERO.trustBadge}
              </span>
            </div>

            <h1 className="mx-auto max-w-3xl text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-text sm:text-5xl lg:mx-0 lg:text-5xl xl:text-6xl">
              {HERO.title}
            </h1>

            <p className="mx-auto max-w-2xl text-lg leading-relaxed text-muted sm:text-xl lg:mx-0">
              {HERO.subtitle}
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-full bg-accent px-9 py-4 lg:py-[18px] min-h-[52px] text-lg font-bold text-white shadow-[0_12px_30px_-18px_rgba(93,122,107,0.45)] transition-all duration-300 hover:bg-accent-dark hover:scale-[1.01] active:scale-[0.99]"
              >
                {HERO.cta}
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-border/70 bg-white/70 px-8 py-4 lg:py-[18px] min-h-[52px] text-[15px] sm:text-[16px] font-medium text-muted transition-all duration-300 hover:bg-white hover:border-border hover:text-text active:scale-[0.99]"
              >
                Написать в WhatsApp
              </a>
            </div>
          </div>

          <div className="relative lg:-translate-y-1">
            <div className="overflow-hidden rounded-[2.5rem] border border-border/70 bg-white shadow-[0_24px_60px_-30px_rgba(0,0,0,0.18)] aspect-[4/3] sm:aspect-square lg:aspect-[4/5] lg:max-h-[85vh]">
              <video
                className="h-full w-full object-cover"
                style={{ objectPosition: 'center 41%', filter: 'grayscale(0.08) saturate(0.66) contrast(1.08) brightness(1.08) hue-rotate(-6deg)' }}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/images/hero-poster.jpg"
              >
                <source
                  src="/video/hero-background-mobile.mp4"
                  type="video/mp4"
                  media="(max-width: 767px)"
                />
                <source src="/video/hero-background.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
