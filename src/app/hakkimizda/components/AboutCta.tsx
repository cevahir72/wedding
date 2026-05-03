import React from 'react';
import SectionCta from '@/components/SectionCta';

export default function AboutCta() {
  return (
    <SectionCta
      theme="dark"
      eyebrow="Rezervasyon"
      title="Tarihinizi Şimdiden Planlayın"
      description="Söz, nişan, kına veya özel davetiniz için uygun tarihleri birlikte değerlendirelim. Kısa bir rezervasyon talebiyle süreci kolayca başlatabilirsiniz."
      primaryAction={{ label: 'Rezervasyon Talebi Gönder', href: '/iletisim' }}
      secondaryAction={{ label: 'Galeriyi İncele', href: '/galeri' }}
    />
  );
}
