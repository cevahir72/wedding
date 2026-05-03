'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const specs = [
{ icon: '◇', label: 'Kolonsuz Salon', desc: 'Engelsiz görüş açısı' },
{ icon: '◇', label: '5m Yüksek Tavan', desc: 'Ferah ve asil atmosfer' },
{ icon: '◇', label: '40–100 Kişi', desc: 'Esnek oturma düzeni' },
{ icon: '◇', label: '2024 Açılış', desc: 'Modern altyapı' }];


export default function VenueHighlights() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal-item').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add('animate-fade-up');
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="galeri"
      ref={sectionRef}
      className="py-20 bg-[#FAF8F5]">
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 reveal-item opacity-100">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">
            Mekanımız
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
            Adalina'yı Keşfedin
          </h2>
          <p className="mt-4 text-muted-foreground font-light max-w-md mx-auto text-sm leading-relaxed">
            Her köşesi özenle tasarlanmış, ışığıyla ve sıcaklığıyla sizi karşılayan butik salonumuz.
          </p>
        </div>

        {/* BENTO GRID — 3 cols
             Row 1: [col-1+2: LargePhoto cs-2 rs-1] [col-3: TallPhoto cs-1 rs-2]
             Row 2: [col-1: SmallPhoto1 cs-1] [col-2: SmallPhoto2 cs-1] [col-3: OCCUPIED]
          */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          {/* LargePhoto: col-span-2 */}
          <div className="reveal-item opacity-100 md:col-span-2 relative overflow-hidden rounded-2xl aspect-[16/9] group">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_1b79e2159-1777659528441.png"
              alt="Adalina salon iç mekan — geniş kolonsuz alan, yüksek tavan, yumuşak aydınlatma"
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="text-white font-serif text-xl">Ana Salon</span>
              <span className="block text-white/70 text-xs uppercase tracking-wider mt-1">Kolonsuz • 5m Tavan</span>
            </div>
          </div>

          {/* TallPhoto: row-span-2 */}
          <div className="reveal-item opacity-100 md:row-span-2 relative overflow-hidden rounded-2xl aspect-[3/4] md:aspect-auto group">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_10053ba13-1772177310208.png"
              alt="Adalina nişan masası — çiçek aranjmanları ve altın detaylarıyla süslenmiş, romantik atmosfer"
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="text-white font-serif text-lg">Masa Dekoru</span>
              <span className="block text-white/70 text-xs uppercase tracking-wider mt-1">Nişan Paketi</span>
            </div>
          </div>

          {/* SmallPhoto1 */}
          <div className="reveal-item opacity-100 relative overflow-hidden rounded-2xl aspect-square group">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_1759fbcc7-1771084866366.png"
              alt="Adalina kına gecesi — geleneksel kına renkleri ve ışık süslemesiyle sıcak atmosfer"
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="text-white font-serif text-base">Kına Gecesi</span>
            </div>
          </div>

          {/* SmallPhoto2 */}
          <div className="reveal-item opacity-100 relative overflow-hidden rounded-2xl aspect-square group">
            <AppImage
              src="https://img.rocket.new/generatedImages/rocket_gen_img_10053ba13-1772177310208.png"
              alt="Adalina söz töreni — çiçekli arka plan, beyaz ve altın renk paleti, romantik aydınlatma"
              fill
              className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="text-white font-serif text-base">Söz Töreni</span>
            </div>
          </div>
        </div>

        {/* Spec pills */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {specs.map((spec, i) =>
          <div
            key={spec.label}
            className="reveal-item opacity-100 flex flex-col items-center text-center p-5 rounded-2xl border border-[#E8DDD6] bg-white hover:border-primary hover:shadow-warm-md transition-all duration-300"
            style={{ animationDelay: `${i * 0.08}s` }}>
            
              <span className="text-primary text-lg mb-2">{spec.icon}</span>
              <span className="font-semibold text-foreground text-sm">{spec.label}</span>
              <span className="text-muted-foreground text-xs mt-1">{spec.desc}</span>
            </div>
          )}
        </div>
      </div>
    </section>);

}