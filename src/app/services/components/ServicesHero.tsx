import React from 'react';

export default function ServicesHero() {
  return (
    <section className="pt-32 pb-16 bg-[#FAF8F5] border-b border-[#E8DDD6]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
          Hizmetlerimiz
        </span>
        <h1 className="font-serif text-5xl md:text-6xl text-foreground tracking-tight leading-tight mb-6">
          Her Törene Özel<br />
          <em className="not-italic text-muted-foreground">Organizasyon Paketi</em>
        </h1>
        <p className="text-muted-foreground font-light text-base md:text-lg leading-relaxed max-w-xl mx-auto">
          Sözden kına gecesine, nişan kutlamalarından kurumsal buluşmalara kadar her etkinliği özenli bir planlama ve zarif bir sunumla hazırlıyoruz.
        </p>
        <div className="mt-8 flex justify-center gap-4 flex-wrap">
          {[
            { label: 'Söz Organizasyonu', id: 'soz' },
            { label: 'Nişan Organizasyonu', id: 'nisan' },
            { label: 'Kına Gecesi', id: 'kina' },
            { label: 'Toplantı & Kurumsal Etkinlik', id: 'toplanti' },
          ]?.map((service) => (
            <a
              key={service?.id}
              href={`#${service?.id}`}
              className="px-5 py-2 rounded-full border border-[#E8DDD6] text-sm text-foreground hover:border-primary hover:text-primary transition-all duration-200 font-medium"
            >
              {service?.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}