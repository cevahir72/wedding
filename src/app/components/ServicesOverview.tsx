'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

const services = [
{
  id: 'soz',
  title: 'Söz Töreni',
  subtitle: 'İki ailenin ilk büyük buluşması',
  desc: 'Sade ve samimi bir atmosferle, söz töreninizi en anlamlı şekilde kutlayın. Özel dekor, ikram ve müzik seçenekleriyle kişiselleştirin.',
  image: "https://images.unsplash.com/photo-1698897550852-6ab63be1d64e",
  alt: 'Söz töreni — çiçekli masa düzeni, beyaz masa örtüsü, altın dekor detayları, sıcak aydınlatma',
  tag: 'En Popüler',
  capacity: '40–80 kişi',
  duration: '3–4 saat'
},
{
  id: 'nisan',
  title: 'Nişan Töreni',
  subtitle: 'Büyük günün ilk adımı',
  desc: 'Kolonsuz geniş salonumuzda, yüksek tavan altında görkemli bir nişan töreni. Tüm dekorasyon ve organizasyon bizden.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_15a69c55c-1765287133840.png",
  alt: 'Nişan töreni — altın çiçek aranjmanları, yüksek tavanlı salon, romantik ışık süslemeleri',
  tag: 'Premium',
  capacity: '60–100 kişi',
  duration: '4–5 saat'
},
{
  id: 'kina',
  title: 'Kına Gecesi',
  subtitle: 'Geleneksel coşkuyla modern şıklık',
  desc: 'Kına gecenizi geleneksel ritüeller ve modern dokunuşlarla harmanlayın. Canlı müzik ve eğlence paketleri mevcuttur.',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_10dd03139-1777058004693.png",
  alt: 'Kına gecesi — kırmızı ve turuncu kına renkleri, geleneksel dekor, ışıklı arka plan',
  tag: 'Eğlenceli',
  capacity: '40–90 kişi',
  duration: '4–6 saat'
}];


export default function ServicesOverview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.srv-item').forEach((el, i) => {
              setTimeout(() => {
                el.classList.add('animate-fade-up');
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-[#F5EDE8]">
      
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">
              Hizmetlerimiz
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
              Her Törene Özel
            </h2>
          </div>
          <Link
            href="/services"
            className="text-sm font-semibold text-foreground border-b border-foreground/30 hover:border-primary hover:text-primary pb-1 transition-all duration-200 self-start md:self-auto">
            
            Tüm Hizmetleri Gör →
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services?.map((svc) =>
          <div
            key={svc?.id}
            className="srv-item opacity-100 group bg-white rounded-2xl overflow-hidden shadow-warm-sm hover:shadow-warm-lg transition-all duration-500 flex flex-col">
            
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <AppImage
                src={svc?.image}
                alt={svc?.alt}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw" />
              
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <span className="absolute top-4 right-4 text-xs font-semibold bg-primary text-primary-foreground px-3 py-1 rounded-full">
                  {svc?.tag}
                </span>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-serif text-2xl text-foreground mb-1">{svc?.title}</h3>
                <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">{svc?.subtitle}</p>
                <p className="text-sm text-muted-foreground leading-relaxed font-light mb-5 flex-1">{svc?.desc}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-5">
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {svc?.capacity}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {svc?.duration}
                  </span>
                </div>
                <Link
                href="/services"
                className="text-xs font-semibold text-primary uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all duration-200">
                
                  Detayları İncele
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}