import React from 'react';

export default function GalleryHero() {
  return (
    <section className="pt-32 pb-16 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4 block">
          Fotoğraf Galerisi
        </span>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground tracking-tight mb-5">
          İlham Veren Kareler
        </h1>
        <p className="text-muted-foreground font-light text-sm md:text-base max-w-xl mx-auto leading-relaxed">
          Sözden nişana, kına gecesinden salon detaylarına kadar Adalina'da hazırlanan özel anlara buradan göz atabilirsiniz.
        </p>
      </div>
    </section>
  );
}
