import React from 'react';

export default function PricingHero() {
  return (
    <section className="pt-32 pb-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4 block">
          Şeffaf Fiyatlandırma
        </span>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground tracking-tight mb-5">
          Paketler & Fiyatlar
        </h1>
        <p className="text-muted-foreground font-light text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Bütçenize ve hayalinizdeki organizasyona uygun paketler. Tüm fiyatlar KDV dahildir. Özel talepler için kişiselleştirilmiş teklif alın.
        </p>
      </div>
    </section>
  );
}
