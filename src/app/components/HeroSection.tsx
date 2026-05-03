'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const bg = el.querySelector('.hero-bg') as HTMLElement;
      if (bg) {
        bg.style.transform = `translateY(${scrollY * 0.35}px)`;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden">
      
      {/* Background Image with Parallax */}
      <div className="absolute inset-0 z-0">
        <div className="hero-bg absolute inset-0 scale-110">
          <AppImage
            src="https://images.unsplash.com/photo-1608538242744-5ba626320a67"
            alt="Adalina Event Hall — aydınlık, yüksek tavanlı, çiçek süslemeli zarif nişan salonu iç mekan"
            fill
            priority
            className="object-cover object-center"
            sizes="100vw" />
          
        </div>
        {/* Multi-layer scrim for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#FAF8F5]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-32 pb-24">
        {/* Eyebrow */}
        <span className="inline-block mb-6 text-xs font-semibold tracking-[0.25em] uppercase text-white/80 animate-fade-up">
          Ankara Etimesgut • 2024
        </span>

        {/* Headline */}
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white tracking-tight leading-[1.05] mb-6 animate-fade-up delay-100">
          Hayalinizdeki Günü<br />
          <em className="not-italic text-white/80 font-serif">Birlikte Yaşayalım</em>
        </h1>

        {/* Sub */}
        <p className="max-w-xl mx-auto text-white/75 text-base md:text-lg leading-relaxed mb-10 animate-fade-up delay-200 font-light">
          Butik ve samimi atmosferimizde, profesyonel DJ & ses/ışık sistemiyle, geniş dans pistinde en özel anlarınızı kutlayın. Gelin odası, ücretsiz otopark ve Etimesgut'a kolay ulaşımla her şey düşünüldü.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-up delay-300">
          <Link
            href="/iletisim"
            className="px-8 py-3.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest hover:bg-[#B8935A] transition-all duration-300 rounded-full shadow-gold">
            Hemen Rezervasyon Yap
          </Link>
          <Link
            href="/services"
            className="group flex items-center gap-2 px-8 py-3.5 border border-white/50 text-white text-xs font-semibold uppercase tracking-widest hover:border-white hover:bg-white/10 transition-all duration-300 rounded-full backdrop-blur-sm">
            Hizmetleri Keşfet
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-16 flex flex-wrap justify-center gap-8 animate-fade-up delay-400">
          {[
          { val: '40–100', label: 'Kişilik Kapasite' },
          { val: '5m', label: 'Yüksek Tavan' },
          { val: '3', label: 'Tören Paketi' }].
          map((s) =>
          <div key={s.label} className="text-center">
              <span className="block text-2xl font-serif text-white">{s.val}</span>
              <span className="block text-xs uppercase tracking-wider text-white/60 mt-1">{s.label}</span>
            </div>
          )}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-float">
        <div className="w-6 h-10 border border-white/40 rounded-full flex items-start justify-center pt-2">
          <div className="w-1 h-2.5 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>);

}