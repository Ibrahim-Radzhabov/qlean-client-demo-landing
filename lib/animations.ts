// GSAP + Lenis smooth scroll initialization
// Dynamic imports prevent SSR issues in Next.js

import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;
let rafCallback: ((time: number) => void) | null = null;

export function initAnimations() {
  if (typeof window === 'undefined') return () => {};

  // Detect performance capabilities
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const memory = (navigator as unknown as { deviceMemory?: number }).deviceMemory ?? 4;
  const isLowEndDevice = memory < 4;

  // On reduced motion or low-end devices, still reveal sections but skip animations
  if (prefersReducedMotion || isLowEndDevice) {
    document.querySelectorAll('.reveal-section').forEach(el => el.classList.add('visible'));
    return () => {};
  }

  // Dynamic import with timeout safety
  const animationReady = Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
  ]);

  const timeout = new Promise<never>((_, reject) =>
    setTimeout(() => reject(new Error('Animation load timeout')), 8000)
  );

  Promise.race([animationReady, timeout])
    .then(([{ default: gsap }, { default: ScrollTrigger }, { default: Lenis }]) => {

      gsap.registerPlugin(ScrollTrigger);

      // Initialize Lenis for Smooth Scroll
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        // @ts-expect-error — smoothTouch exists in Lenis but not in types
        smoothTouch: false,
        touchMultiplier: 2,
      });

      lenisInstance = lenis;

      lenis.on('scroll', ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0, 0);

      // Fade up sections as they enter viewport
      const sections = document.querySelectorAll('.reveal-section');
      sections.forEach((section) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 85%',
          toggleClass: 'visible',
          once: true,
        });
      });

      // Stagger children animation
      const staggerGroups = document.querySelectorAll('.stagger-children');
      staggerGroups.forEach((group) => {
        ScrollTrigger.create({
          trigger: group,
          start: 'top 85%',
          toggleClass: 'visible',
          once: true,
        });
      });

    })
    .catch(() => {
      // Fallback: reveal all sections immediately without animation
      document.querySelectorAll('.reveal-section').forEach(el => el.classList.add('visible'));
      document.querySelectorAll('.stagger-children').forEach(el => el.classList.add('visible'));
    });

  // Cleanup function — properly destroys Lenis and removes GSAP ticker
  return () => {
    if (lenisInstance) {
      lenisInstance.destroy();
      lenisInstance = null;
    }
    if (rafCallback) {
      import('gsap').then(({ default: gsap }) => {
        if (rafCallback) {
          gsap.ticker.remove(rafCallback);
          rafCallback = null;
        }
      }).catch(() => {});
    }
  };
}
