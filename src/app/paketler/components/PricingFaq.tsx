'use client';

import React, { useState } from 'react';

const faqs = [
  {
    q: 'Fiyatlara neler dahil?',
    a: 'Her paketin içeriği yukarıda detaylı olarak belirtilmiştir. Genel olarak salon kiralama, dekor, ses sistemi ve organizasyon koordinatörü tüm paketlere dahildir.',
  },
  {
    q: 'Rezervasyon için ne kadar önceden başvurmalıyım?',
    a: 'Popüler tarihlerin dolmaması için en az 2–3 ay öncesinden rezervasyon yapmanızı öneririz. Yoğun sezonlarda (Nisan–Haziran, Eylül–Kasım) bu süre 4–6 aya çıkabilir.',
  },
  {
    q: 'Depozito alıyor musunuz?',
    a: 'Evet, rezervasyonun kesinleşmesi için toplam ücretin %30\'u kadar depozito alınmaktadır. Kalan ödeme etkinlik tarihinden 1 hafta önce tamamlanır.',
  },
  {
    q: 'İptal politikanız nedir?',
    a: 'Etkinlikten 30 gün öncesine kadar yapılan iptallerde depozito iade edilir. 30 günden kısa sürede yapılan iptallerde depozito iade edilmez.',
  },
  {
    q: 'Kendi ikram/catering firmamı getirebilir miyim?',
    a: 'Evet, anlaşmalı catering firmalarımız dışında kendi tercih ettiğiniz firmayı da getirebilirsiniz. Mutfak kullanımı için ek ücret uygulanabilir.',
  },
  {
    q: 'Dekor konusunda özel isteklerim olabilir mi?',
    a: 'Kesinlikle! Tüm paketlerimizde dekor özelleştirme mümkündür. Renk paleti, tema ve detaylar için organizasyon koordinatörümüzle birlikte çalışırsınız.',
  },
];

export default function PricingFaq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">SSS</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">Sık Sorulan Sorular</h2>
        </div>

        <div className="space-y-3">
          {faqs?.map((faq, i) => (
            <div key={i} className="border border-[#E8DDD6] rounded-xl overflow-hidden">
              <button
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F5] transition-colors duration-200"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-foreground">{faq?.q}</span>
                <svg
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-6 pb-5">
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{faq?.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
