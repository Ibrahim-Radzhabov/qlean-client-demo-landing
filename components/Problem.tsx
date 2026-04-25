'use client';

import { useState, useEffect } from 'react';
import { PROBLEM_ITEMS } from '@/lib/constants';

const PROBLEM_IMAGES = PROBLEM_ITEMS.filter(item => 'image' in item);

export default function Problem() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [totalTime, setTotalTime] = useState(0);
  const [displayTime, setDisplayTime] = useState(0);

  const handleCheck = (id: string, time: number) => {
    const newChecked = new Set(checkedItems);
    let newTime = totalTime;

    if (newChecked.has(id)) {
      newChecked.delete(id);
      newTime -= time;
    } else {
      newChecked.add(id);
      newTime += time;
    }

    setCheckedItems(newChecked);
    setTotalTime(newTime);
  };

  // Animate the number counting up/down
  useEffect(() => {
    if (displayTime === totalTime) return;

    const rate = Math.max(0.1, Math.abs(totalTime - displayTime) / 10);
    const timeout = setTimeout(() => {
      setDisplayTime(prev => {
        if (prev < totalTime) return Number((prev + rate).toFixed(1));
        if (prev > totalTime) return Number((prev - rate).toFixed(1));
        return prev;
      });
    }, 30);

    return () => clearTimeout(timeout);
  }, [totalTime, displayTime]);

  // Derive images to show based on selection
  const selectedImages = PROBLEM_IMAGES.filter(item => checkedItems.has(item.id));
  const defaultImages = PROBLEM_IMAGES.filter(i => ['kitchen', 'dust', 'bathroom'].includes(i.id));
  const backupImages = PROBLEM_IMAGES.slice(0, 3); // Extra fallback
  const displayImages = Array.from(new Set([...selectedImages, ...defaultImages, ...backupImages])).slice(0, 3);

  return (
    <section id="problem" className="py-28 bg-surface overflow-hidden relative">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Interactive Checklist */}
          <div className="reveal-section z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold mb-4 text-text leading-tight tracking-tight">
              Что крадёт ваш вечер?
            </h2>
            <p className="text-muted text-[17px] mb-10 leading-relaxed">
              Отметьте задачи и узнайте, сколько времени можно освободить.
            </p>

            <div className="space-y-2.5 mb-10">
              {PROBLEM_ITEMS.map((item, index) => (
                <label
                  key={item.id}
                  className={`group flex items-center p-5 sm:px-5 sm:py-4 min-h-[56px] sm:min-h-[auto] rounded-2xl cursor-pointer transition-all duration-400 border relative ${
                    checkedItems.has(item.id)
                      ? 'bg-white border-accent/60 shadow-md transform scale-[1.015] z-10 ring-1 ring-accent/10'
                      : 'bg-white/50 border-white/80 hover:bg-white hover:border-accent/30 hover:shadow-sm hover:-translate-y-[1px]'
                  }`}
                  style={{ transitionDelay: `${index * 20}ms` }}
                >
                  <div className="relative flex-shrink-0 w-[22px] h-[22px] mr-4">
                    <input
                      type="checkbox"
                      className="peer sr-only"
                      checked={checkedItems.has(item.id)}
                      onChange={() => handleCheck(item.id, item.timeHours)}
                    />
                    <div className={`w-[22px] h-[22px] rounded-[7px] border-[2px] transition-all duration-400 flex items-center justify-center ${
                      checkedItems.has(item.id)
                        ? 'border-accent bg-accent shadow-sm shadow-accent/30 scale-105'
                        : 'border-border/80 group-hover:border-accent/50 group-hover:scale-105 group-hover:bg-accent/5'
                    }`}>
                      <svg
                        className={`w-3.5 h-3.5 text-white transform transition-all duration-300 ${
                          checkedItems.has(item.id) ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                  <span className={`text-[17px] font-medium transition-colors duration-300 ${checkedItems.has(item.id) ? 'text-text' : 'text-text/70 group-hover:text-text'}`}>
                    {item.label}
                  </span>
                </label>
              ))}
            </div>

            {/* Result card */}
            {totalTime === 0 ? (
              <div className="relative p-8 sm:p-10 rounded-[2rem] border border-border bg-white overflow-hidden transition-all duration-500 shadow-sm">
                <h3 className="text-[22px] font-bold text-text tracking-tight mb-2">Сколько времени уходит на уборку?</h3>
                <p className="text-text/70 mb-1 font-medium">Выберите пункты выше, чтобы рассчитать потерю времени.</p>
                <p className="text-[15px] text-muted">Мы покажем, сколько часов в неделю можно вернуть себе.</p>
              </div>
            ) : (
              <div className="relative p-8 sm:p-10 rounded-[2rem] border border-accent/20 bg-white shadow-premium-lg overflow-hidden transition-all duration-500">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
                
                <h3 className="text-[26px] font-bold text-text tracking-tight mb-2 relative z-10 leading-tight">
                  Вы теряете около <span className="text-accent">{displayTime.toFixed(1).replace('.0', '')} часов</span> в неделю
                </h3>
                <p className="text-text/70 mb-8 relative z-10 leading-relaxed font-medium">
                  Это <span className="text-text font-bold">{(displayTime * 4).toFixed(1).replace('.0', '')} часов</span> в месяц, которые можно освободить для себя.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 relative z-10">
                  <a href="#contact" className="inline-flex items-center justify-center px-6 py-4 min-h-[52px] bg-accent w-full sm:w-auto text-white font-bold rounded-xl hover:bg-accent-dark transition-colors">
                    Заказать уборку
                  </a>
                  <a href="#pricing" className="inline-flex items-center justify-center px-6 py-4 min-h-[52px] bg-surface w-full sm:w-auto text-center text-text font-bold rounded-xl hover:bg-border/50 border border-border/50 transition-colors">
                    Рассчитать стоимость
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Controlled pain collage */}
          <div className="reveal-section relative flex flex-col gap-3 lg:gap-4 h-[380px] sm:h-[480px] lg:h-[620px] w-full">
            {/* Main Image */}
            <div className="relative w-full flex-[1.6] rounded-[2rem] overflow-hidden shadow-sm border border-border/80 group bg-surface">
              <img
                src={encodeURI(displayImages[0].image as string)}
                alt={displayImages[0].label}
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.02]"
                style={{ filter: 'grayscale(0.12) contrast(1.05) brightness(1.02) saturate(0.85) hue-rotate(-2deg)' }}
                draggable={false}
              />
            </div>
            
            {/* Secondary Images Strip */}
            <div className="hidden sm:flex w-full gap-3 lg:gap-4 flex-1">
              <div className="relative flex-1 rounded-[2rem] overflow-hidden shadow-sm border border-border/80 group bg-surface">
                <img
                  src={encodeURI(displayImages[1].image as string)}
                  alt={displayImages[1].label}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.02]"
                  style={{ filter: 'grayscale(0.12) contrast(1.05) brightness(1.02) saturate(0.85) hue-rotate(-2deg)' }}
                  draggable={false}
                />
              </div>
              <div className="relative flex-1 rounded-[2rem] overflow-hidden shadow-sm border border-border/80 group bg-surface">
                <img
                  src={encodeURI(displayImages[2].image as string)}
                  alt={displayImages[2].label}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.02]"
                  style={{ filter: 'grayscale(0.12) contrast(1.05) brightness(1.02) saturate(0.85) hue-rotate(-2deg)' }}
                  draggable={false}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
