import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServicePageHero from '@/app/services/components/ServicePageHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import ServicesCta from '@/app/services/components/ServicesCta';

export default function SozPage() {
  return (
    <>
      <Header />
      <main>
        <ServicePageHero
          title="Söz Töreni"
          subtitle="İki Ailenin İlk Büyük Buluşması"
          image="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Söz töreni — beyaz çiçek süslemeli masa düzeni, altın mumluklar ve romantik aydınlatma"
        />
        <ServiceDetail
          id="soz-detay"
          title="Söz Töreni"
          subtitle="İki ailenin ilk büyük buluşması"
          description="Söz töreni, evlilik yolculuğunuzun ilk resmi adımıdır. Adalina'da bu özel anı, samimi bir atmosfer ve titiz bir organizasyonla taçlandırıyoruz. Çiçek aranjmanlarından masa düzenine, ikram seçeneklerinden müzik listesine kadar her detay sizin için özenle hazırlanır. Kolonsuz salonumuzda tüm misafirleriniz o anı birlikte yaşar."
          image="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Söz töreni masası — beyaz örtü, taze çiçek aranjmanı, altın şamdan ve zarif tabak düzeni"
          features={[
            'Özel çiçek aranjmanı ve masa dekoru',
            'Kişiselleştirilmiş isim kartları ve menü',
            'Fotoğraf köşesi (backdrop) kurulumu',
            'Temalı balon ve süsleme paketi',
            'Ses sistemi ve müzik koordinasyonu',
            'Organizasyon koordinatörü desteği',
            'Karşılama servisi ve ikram',
          ]}
          capacity="40–80 kişi"
          duration="3–4 saat"
          imageLeft={false}
        />
        <section className="py-16 bg-[#F5EDE8]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">Süreç</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">Söz Töreniniz Nasıl Planlanır?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'İlk Görüşme', desc: 'Hayalinizdeki söz törenini dinliyor, salonumuzu birlikte geziyoruz.' },
                { step: '02', title: 'Konsept Tasarım', desc: 'Renk paleti, dekor ve ikram seçeneklerini birlikte belirliyoruz.' },
                { step: '03', title: 'Hazırlık', desc: 'Tüm dekor ve organizasyon ekibimiz törenden önce hazırlıklarını tamamlar.' },
                { step: '04', title: 'Özel Gün', desc: 'Siz sadece mutlu olun; geri kalanını biz hallederiz.' },
              ]?.map((item) => (
                <div key={item?.step} className="bg-white rounded-2xl p-7 border border-[#E8DDD6]">
                  <span className="font-serif text-5xl text-primary/20">{item?.step}</span>
                  <h3 className="font-serif text-xl text-foreground mt-3 mb-2">{item?.title}</h3>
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
