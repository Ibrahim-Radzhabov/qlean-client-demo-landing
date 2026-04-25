'use client';

import { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Problem from '@/components/Problem';
import Services from '@/components/Services';
import Trust from '@/components/Trust';
import Pricing from '@/components/Pricing';
import { Final, Footer } from '@/components/Final';
import StickyCTA from '@/components/StickyCTA';
import { initAnimations } from '@/lib/animations';

export default function Home() {
  
  useEffect(() => {
    // Initialize standard GSAP and Smooth scroll
    const cleanup = initAnimations();
    return () => {
      cleanup();
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col">
      <Header />
      <Hero />
      <Problem />
      <Services />
      <Trust />
      <Pricing />
      <Final />
      <Footer />
      <StickyCTA />
    </main>
  );
}
