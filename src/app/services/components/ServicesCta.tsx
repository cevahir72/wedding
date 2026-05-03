import React from 'react';
import SectionCta from '@/components/SectionCta';

export default function ServicesCta() {
  return (
    <SectionCta
      theme="light"
      title="Sorularınız İçin WhatsApp Hattımız Açık"
      description="Paketler, uygun tarih durumu ve organizasyon detayları için bize WhatsApp üzerinden yazın. Ekibimiz size hızlıca dönüş yapıp süreci birlikte netleştirsin."
      primaryAction={{ label: 'İletişim Formunu Aç', href: '/iletisim' }}
      secondaryAction={{ label: "WhatsApp'tan Ulaşın", href: 'https://wa.me/905001234567', external: true }}
    />
  );
}