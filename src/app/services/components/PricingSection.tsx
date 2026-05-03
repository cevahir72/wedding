import React from 'react';
import Link from 'next/link';

const packages = [
  {
    name: 'Temel Paket',
    tag: 'Söz / Kına',
    price: '₺15.000',
    duration: '3 saat',
    color: 'bg-white',
    featured: false,
    features: [
      'Temel çiçek aranjmanı',
      'Masa ve sandalye düzeni',
      'Ses sistemi',
      'Organizasyon koordinatörü',
      'Karşılama servisi',
    ],
    excluded: ['Catering hizmeti', 'Fotoğraf/video', 'Ulaşım'],
  },
  {
    name: 'Premium Paket',
    tag: 'Nişan Töreni',
    price: '₺28.000',
    duration: '5 saat',
    color: 'bg-foreground',
    featured: true,
    features: [
      'Premium taze çiçek aranjmanı',
      'LED ve mum aydınlatma',
      'Profesyonel ses & DJ',
      'Kokteyl ikram hizmeti',
      'Gelin-damat giriş organizasyonu',
      'Fotoğraf köşesi kurulumu',
      'Organizasyon koordinatörü',
    ],
    excluded: ['Dış catering', 'Profesyonel fotoğrafçı'],
  },
  {
    name: 'Lüks Paket',
    tag: 'Tüm Törenler',
    price: '₺45.000',
    duration: '6 saat',
    color: 'bg-white',
    featured: false,
    features: [
      'Tam özel dekor tasarımı',
      'Taze çiçek & tematik süsleme',
      'Premium ikram menüsü',
      'Canlı müzik / DJ',
      'Profesyonel fotoğraf & video',
      'Gelin arabası organizasyonu',
      'VIP misafir karşılama',
      'Özel pasta & tatlı büfesi',
    ],
    excluded: [],
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 bg-[#F5EDE8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">
            Paketler & Fiyatlar
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
            Bütçenize Uygun Seçenekler
          </h2>
          <p className="mt-4 text-muted-foreground font-light text-sm max-w-md mx-auto leading-relaxed">
            Tüm fiyatlar KDV dahildir. Özel tarih ve misafir sayısına göre kişiselleştirilmiş teklif için bizimle iletişime geçin.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {packages?.map((pkg) => (
            <div
              key={pkg?.name}
              className={`rounded-2xl overflow-hidden shadow-warm-md flex flex-col ${
                pkg?.featured ? 'ring-2 ring-primary scale-[1.02]' : ''
              } ${pkg?.color}`}
            >
              {pkg?.featured && (
                <div className="bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest text-center py-2">
                  En Çok Tercih Edilen
                </div>
              )}
              <div className={`p-8 flex flex-col flex-1 ${pkg?.featured ? 'text-white' : ''}`}>
                <div className="mb-6">
                  <span className={`text-xs font-semibold uppercase tracking-wider ${pkg?.featured ? 'text-primary' : 'text-primary'}`}>
                    {pkg?.tag}
                  </span>
                  <h3 className={`font-serif text-2xl mt-1 mb-4 ${pkg?.featured ? 'text-white' : 'text-foreground'}`}>
                    {pkg?.name}
                  </h3>
                  <div className="flex items-baseline gap-2">
                    <span className={`text-4xl font-serif ${pkg?.featured ? 'text-white' : 'text-foreground'}`}>
                      {pkg?.price}
                    </span>
                    <span className={`text-sm ${pkg?.featured ? 'text-white/60' : 'text-muted-foreground'}`}>
                      / {pkg?.duration}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3 mb-6 flex-1">
                  {pkg?.features?.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 ${pkg?.featured ? 'bg-primary/30' : 'bg-secondary'}`}>
                        <svg className={`w-2.5 h-2.5 ${pkg?.featured ? 'text-primary' : 'text-primary'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className={pkg?.featured ? 'text-white/80' : 'text-foreground/80'}>{f}</span>
                    </li>
                  ))}
                  {pkg?.excluded?.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm opacity-40">
                      <span className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 bg-gray-200">
                        <svg className="w-2.5 h-2.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </span>
                      <span className={pkg?.featured ? 'text-white/40' : 'text-muted-foreground'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`mt-auto text-center py-3 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-300 ${
                    pkg?.featured
                      ? 'bg-primary text-primary-foreground hover:bg-[#B8935A]'
                      : 'border border-[#E8DDD6] text-foreground hover:border-primary hover:text-primary'
                  }`}
                >
                  Bu Paketi Seç
                </Link>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          * Fiyatlar 2025 yılı için geçerlidir. Özel tarihler ve yüksek sezon için ek ücret uygulanabilir.
        </p>
      </div>
    </section>
  );
}