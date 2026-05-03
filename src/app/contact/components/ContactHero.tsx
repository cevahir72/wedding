import React from 'react';

export default function ContactHero() {
  return (
    <section className="pt-32 pb-12 bg-[#FAF8F5] border-b border-[#E8DDD6]">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
          İletişim & Rezervasyon
        </span>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground tracking-tight leading-tight mb-5">
          Tarihinizi Ayırtın
        </h1>
        <p className="text-muted-foreground font-light text-base md:text-lg leading-relaxed max-w-lg mx-auto">
          Hayalinizdeki organizasyonu birlikte planlamak için size bir mesaj kadar yakınız. Kısa formu doldurun, ekibimiz en kısa sürede size özel dönüş yapsın.
        </p>
      </div>
    </section>
  );
}