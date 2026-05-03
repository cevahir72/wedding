import React from 'react';
import SectionCta from '@/components/SectionCta';

export default function PricingCta() {
  return (
    <SectionCta
      theme="tint"
      eyebrow="Hızlı İletişim"
      title="WhatsApp'tan Yazın, Süreci Hızla Başlatalım"
      description="Paket detayları, fiyat seçenekleri ve uygunluk bilgisi için WhatsApp hattımızdan bize ulaşın. Size en uygun planı birlikte oluşturalım."
      primaryAction={{ label: 'İletişim Formunu Aç', href: '/iletisim' }}
      secondaryAction={{ label: "WhatsApp'tan Ulaşın", href: 'https://wa.me/905001234567', external: true }}
    />
  );
}
