import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ServicesHero from '@/app/services/components/ServicesHero';
import ServiceDetail from '@/app/services/components/ServiceDetail';
import PricingSection from '@/app/services/components/PricingSection';
import ServicesCta from '@/app/services/components/ServicesCta';

export const metadata: Metadata = {
  title: 'Hizmetler | Ankara Nişan Salonu ve Söz Mekanı',
  description:
    'Ankara nişan salonu, Etimesgut söz mekanı ve Ankara kına gecesi yeri arayanlar için butik nişan organizasyonu Ankara hizmetleri.',
};

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main>
        <ServicesHero />
        <ServiceDetail
          id="soz"
          title="Söz Organizasyonu"
          subtitle="İki ailenin zarif ilk buluşması"
          description="Söz organizasyonunuzu, ailelerin bir araya geldiği o özel ana yakışan sıcak ve düzenli bir atmosferle planlıyoruz. Adalina'da her detay; rahat akış, şık sunum ve samimi bir karşılama hissi etrafında özenle kurgulanır."
          image="https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Söz töreni — beyaz çiçek süslemeli masa düzeni, altın mumluklar, romantik aydınlatma, zarif tablo"
          features={[
            'Konsepte uygun masa düzeni ve çiçek dekorasyonu',
            'Karşılama ikramları ve servis planlaması',
            'Fotoğraf köşesi ve arka fon kurulumu',
            'Etkinlik akışı için organizasyon koordinasyonu',
          ]}
          capacity="40–80 kişi"
          duration="3–4 saat"
          imageLeft={false}
          ctaText="Söz Organizasyonunu Planla"
        />
        <ServiceDetail
          id="nisan"
          title="Nişan Organizasyonu"
          subtitle="Şık, akıcı ve unutulmaz bir kutlama"
          description="Nişan gecenizi, hem ailelerinizi hem misafirlerinizi keyifle ağırlayabileceğiniz zarif bir kurgu ile hazırlıyoruz. Salon yerleşiminden sunum detaylarına kadar tüm adımları kusursuz bir deneyim yaratacak şekilde birlikte şekillendiriyoruz."
          image="https://images.unsplash.com/photo-1537633552985-df8429e8048b?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Nişan töreni — çiçekli büyük masa aranjmanı, altın ve beyaz renk paleti, yüksek tavanlı salon"
          features={[
            'Nişan masası ve sahne alanı tasarımı',
            'Karşılama düzeni ve ikram servisi organizasyonu',
            'Ses sistemi ile müzik akışı planlaması',
            'Giriş, yüzük ve kutlama anları için koordinasyon',
          ]}
          capacity="60–100 kişi"
          duration="4–5 saat"
          imageLeft={true}
          ctaText="Nişan Gecesi İçin Teklif Al"
        />
        <ServiceDetail
          id="kina"
          title="Kına Gecesi"
          subtitle="Geleneksel ruhu modern bir yorumla"
          description="Kına gecenizi duygusu yüksek, enerjisi güçlü ve estetik açıdan dengeli bir atmosferle hazırlıyoruz. Ritüellerin akışını korurken eğlenceyi yükselten detaylarla hem sıcak hem de profesyonel bir gece deneyimi sunuyoruz."
          image="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Kına gecesi — geleneksel kırmızı ve turuncu kına dekorasyonu, ışıklı arka plan, renkli süslemeler"
          features={[
            'Kına konseptine uygun dekor ve sahne düzeni',
            'Kına tepsisi, aksesuar ve seremonik hazırlıklar',
            'Müzik, giriş ve eğlence akışının koordinasyonu',
            'Misafirler için ikram ve servis planlaması',
          ]}
          capacity="40–90 kişi"
          duration="4–6 saat"
          imageLeft={false}
          ctaText="Kına Geceni Birlikte Tasarlayalım"
        />
        <ServiceDetail
          id="toplanti"
          title="Toplantı & Kurumsal Etkinlik"
          subtitle="Profesyonel buluşmalar için özenli organizasyon"
          description="Toplantı, lansman ve kurumsal buluşmalarınızı markanızın ciddiyetine yakışan düzenli ve güçlü bir atmosferle hayata geçiriyoruz. Teknik ihtiyaçlardan ikram planına kadar tüm süreci kontrollü, rahat ve profesyonel bir akışla yönetiyoruz."
          image="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2400&auto=format&fit=crop"
          imageAlt="Kurumsal etkinlik — modern salon düzeni, sunum alanı ve profesyonel masa yerleşimi"
          features={[
            'Sunum düzenine uygun salon yerleşimi',
            'Ses, mikrofon ve görüntü altyapısı koordinasyonu',
            'Kahve molası ve ikram servis planlaması',
            'Etkinlik boyunca operasyon ve zaman yönetimi desteği',
          ]}
          capacity="20–100 kişi"
          duration="2–8 saat"
          imageLeft={true}
          ctaText="Kurumsal Etkinlik Teklifi İste"
        />
        <PricingSection />
        <ServicesCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}