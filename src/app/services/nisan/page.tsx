import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServicePageHero from '@/app/services/components/ServicePageHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import ServicesCta from '@/app/services/components/ServicesCta';

export default function NisanPage() {
  return (
    <>
      <Header />
      <main>
        <ServicePageHero
          title="Nişan Töreni"
          subtitle="Büyük Günün İlk Adımı"
          image="https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Nişan töreni — büyük çiçekli masa aranjmanı, altın ve beyaz renk paleti, yüksek tavanlı salon"
        />
        <ServiceDetail
          id="nisan-detay"
          title="Nişan Töreni"
          subtitle="Büyük günün ilk adımı"
          description="Nişan töreniniz, ömür boyu hatırlayacağınız anların başında gelir. Adalina'nın kolonsuz, yüksek tavanlı salonunda tüm misafirleriniz birbirini net görebilir, siz ise sahneye çıkmış gibi hissedebilirsiniz. Premium dekorasyon ve ikram paketleriyle görkemli bir nişan sizi bekliyor. Her detay, o anı mükemmel kılmak için titizlikle planlanır."
          image="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Nişan dekorasyonu — taze beyaz çiçekler, altın aksesuarlar ve romantik mum ışığı"
          features={[
            'Premium taze çiçek aranjmanı',
            'Özel nişan pastası masası kurulumu',
            'LED ve mum aydınlatma düzenlemesi',
            'Profesyonel ses sistemi ve DJ koordinasyonu',
            'Karşılama kokteyli ikram hizmeti',
            'Organizasyon ve protokol koordinatörü',
            'Gelin-damat giriş organizasyonu',
            'Fotoğraf köşesi (backdrop) kurulumu',
          ]}
          capacity="60–100 kişi"
          duration="4–5 saat"
          imageLeft={true}
        />
        <section className="py-16 bg-[#F5EDE8]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">Neden Adalina?</span>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">Nişanınız İçin Fark Yaratan Detaylar</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Kolonsuz Salon', desc: 'Tüm misafirleriniz sahneyi engelsiz görebilir. Yüzük takma anı herkes tarafından net izlenir.' },
                { title: 'Özel Giriş Organizasyonu', desc: 'Çiftin salona girişi, özel müzik ve ışık efektleriyle unutulmaz bir ana dönüşür.' },
                { title: 'Premium Dekor', desc: 'Taze çiçekler, LED aydınlatma ve özel backdrop ile salonunuz bir masala dönüşür.' },
                { title: 'Kokteyl Servisi', desc: 'Misafirleriniz karşılama kokteyli ile ağırlanır; ikram menünüzü birlikte tasarlarız.' },
                { title: 'Koordinatör Desteği', desc: 'Deneyimli organizasyon koordinatörümüz törenden önce ve törende yanınızda olur.' },
                { title: 'Fotoğraf Köşesi', desc: 'Özel tasarım backdrop ve aksesuarlarla misafirleriniz anlarını ölümsüzleştirir.' },
              ]?.map((item) => (
                <div key={item?.title} className="bg-white rounded-2xl p-7 border border-[#E8DDD6] hover:border-primary/40 transition-colors duration-200">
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
