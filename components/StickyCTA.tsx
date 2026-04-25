'use client';

import { useEffect, useState } from 'react';
import { COMPANY } from '@/lib/constants';

export default function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const heroHeight = document.getElementById('hero')?.offsetHeight || 600;
      const pricingTop = document.getElementById('pricing')?.offsetTop || 2000;

      const isMobile = window.innerWidth < 768;

      if (!isMobile) {
        setIsVisible(false);
        return;
      }

      if (scrollY > heroHeight * 0.8 && scrollY < pricingTop - window.innerHeight + 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div
      className={`fixed bottom-6 left-0 right-0 z-30 px-4 md:hidden transition-all duration-500 ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <div className="glass rounded-2xl shadow-premium-lg border border-white/60 p-2 flex items-center justify-between gap-2">
        <a
          href={`tel:${COMPANY.phoneRaw}`}
          className="w-12 h-12 flex items-center justify-center bg-surface rounded-xl text-accent flex-shrink-0 active:scale-95 transition-transform"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
        <a
          href="#pricing"
          className="flex-1 bg-accent text-white h-12 rounded-xl flex items-center justify-center font-bold text-[15px] shadow-lg shadow-accent/25 active:scale-[0.98] transition-transform btn-shine"
        >
          Узнать стоимость
          <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>
      </div>
    </div>
  );
}
