import React from 'react';
import SectionCta from '@/components/SectionCta';

export default function CtaStrip() {
  return (
    <SectionCta
      theme="dark"
      eyebrow="Rezervasyon"
      title={
        <>
          Özel Gününüz İçin<br />
          <em className="not-italic text-white/70">Tarihinizi Birlikte Planlayalım</em>
        </>
      }
      description="Söz, nişan, kına veya kurumsal etkinliğiniz için uygun tarih ve konsept seçeneklerini birlikte belirleyelim. Formu doldurun, ekibimiz size kısa sürede dönüş yapsın."
      primaryAction={{ label: 'Rezervasyon Talebi Gönder', href: '/iletisim' }}
      secondaryAction={{
        label: 'WhatsApp',
        href: 'https://wa.me/905001234567?text=Merhaba%2C%20rezervasyon%20hakkında%20bilgi%20almak%20istiyorum.',
        external: true,
      }}
    />
  );
}