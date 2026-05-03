import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServicePageHero from '@/app/services/components/ServicePageHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import ServicesCta from '@/app/services/components/ServicesCta';

export default function ToplantiPage() {
  return (
    <>
      <Header />
      <main>
        <ServicePageHero
          title="Toplantı & Özel Etkinlik"
          subtitle="Kurumsal ve Özel Organizasyonlar"
          image="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Toplantı salonu — modern düzen, projeksiyon ekranı ve profesyonel aydınlatma"
        />
        <ServiceDetail
          id="toplanti-detay"
          title="Toplantı & Özel Etkinlik"
          subtitle="Kurumsal ve özel organizasyonlar"
          description="Adalina'nın esnek salon düzeni, kurumsal toplantılardan doğum günü kutlamalarına, mezuniyet partilerinden özel davetlere kadar her türlü etkinliğe uyum sağlar. Profesyonel teknik altyapı, özelleştirilebilir dekor ve deneyimli ekibimizle etkinliğinizi bir üst seviyeye taşıyoruz."
          image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Özel etkinlik düzeni — yuvarlak masalar, çiçek aranjmanları ve şık aydınlatma"
          features={[
            'Esnek salon düzeni (tiyatro, sınıf, U-şekli, kokteyl)',
            'Projeksiyon ve sunum ekipmanları',
            'Profesyonel ses ve mikrofon sistemi',
            'Özelleştirilebilir dekor ve masa düzeni',
            'Catering ve ikram koordinasyonu',
            'Teknik destek ve organizasyon koordinatörü',
            'Wi-Fi ve teknik altyapı',
          ]}
          capacity="20–100 kişi"
          duration="2–8 saat"
          imageLeft={true}
        />
        <section className="py-16 bg-[#F5EDE8]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">Etkinlik Türleri</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">Her Organizasyon İçin Uygun</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { title: 'Kurumsal Toplantı', icon: '🏢' },
                { title: 'Doğum Günü', icon: '🎂' },
                { title: 'Mezuniyet', icon: '🎓' },
                { title: 'Özel Davet', icon: '🥂' },
                { title: 'Bebek Partisi', icon: '🍼' },
                { title: 'Yıl Dönümü', icon: '💍' },
              ]?.map((item) => (
                <div key={item?.title} className="bg-white rounded-2xl p-5 border border-[#E8DDD6] text-center hover:border-primary/40 transition-colors duration-200">
                  <span className="text-3xl block mb-3">{item?.icon}</span>
                  <p className="text-xs font-semibold text-foreground leading-tight">{item?.title}</p>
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
