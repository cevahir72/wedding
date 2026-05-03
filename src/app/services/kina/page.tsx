import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServicePageHero from '@/app/services/components/ServicePageHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import ServicesCta from '@/app/services/components/ServicesCta';

export default function KinaPage() {
  return (
    <>
      <Header />
      <main>
        <ServicePageHero
          title="Kına Gecesi"
          subtitle="Geleneksel Coşkuyla Modern Şıklık"
          image="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Kına gecesi — geleneksel kırmızı ve turuncu dekorasyon, ışıklı arka plan ve renkli süslemeler"
        />
        <ServiceDetail
          id="kina-detay"
          title="Kına Gecesi"
          subtitle="Geleneksel coşkuyla modern şıklık"
          description="Kına gecenizi Adalina'nın sıcak atmosferinde, geleneksel ritüeller ve modern dokunuşlarla harmanlayın. Canlı davul zurna ya da DJ eşliğinde eğlenceli bir gece için özel kına paketi sunuyoruz. Gelinlik süslemesinden kına ateşine kadar her an belgelenir. Annenizin, halanızın, tüm sevdiklerinizin gözyaşlarla güldüğü o geceyi birlikte tasarlayalım."
          image="https://images.unsplash.com/photo-1478146059778-26028b07395a?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Kına gecesi dekorasyonu — kırmızı ve turuncu çiçekler, geleneksel kına tepsileri ve ışıklı süslemeler"
          features={[
            'Geleneksel kına dekorasyonu ve ışıklandırma',
            'Kına tepsileri ve gelinlik süslemesi',
            'Canlı müzik veya DJ seçeneği',
            'Özel kına gecesi ikram menüsü',
            'Oyun ve eğlence organizasyonu',
            'Fotoğraf ve video çekim koordinasyonu',
            'Geleneksel kına ritüeli organizasyonu',
          ]}
          capacity="40–90 kişi"
          duration="4–6 saat"
          imageLeft={false}
        />
        <section className="py-16 bg-[#F5EDE8]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">Müzik Seçenekleri</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">Gecenizin Ritmi Sizin Seçiminiz</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Canlı Davul & Zurna',
                  desc: 'Geleneksel Türk kına gecesi atmosferi için canlı davul zurna ekibi. Geleneksel oyunlar ve ritüeller için en otantik seçenek.',
                  tag: 'Geleneksel',
                },
                {
                  title: 'DJ & Elektronik',
                  desc: 'Modern kına gecesi için profesyonel DJ ve ses sistemi. Hem geleneksel hem pop müzik listesiyle eğlenceli bir gece.',
                  tag: 'Modern',
                },
                {
                  title: 'Karma Program',
                  desc: 'İlk bölüm geleneksel ritüeller için canlı müzik, ikinci bölüm eğlence için DJ. Her iki dünyanın en iyisi.',
                  tag: 'Karma',
                },
              ]?.map((item) => (
                <div key={item?.title} className="bg-white rounded-2xl p-7 border border-[#E8DDD6]">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-3 block">{item?.tag}</span>
                  <h3 className="font-serif text-xl text-foreground mb-3">{item?.title}</h3>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{item?.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <ServicesCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
