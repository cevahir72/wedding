'use client';

import React, { useEffect, useRef } from 'react';

const testimonials = [
  {
    quote: 'Kızımızın nişanını Adalina\'da yaptırdık ve her şey mükemmeldi. Bilal Bey başından sonuna kadar yanımızdaydı, hiçbir detayı atlamadı. Nurten Hanım ise ikramlar konusunda gerçekten özen gösterdi; misafirlerimiz yemeklerin lezzetini hâlâ konuşuyor. Salonun sıcak atmosferi ve zarif dekorasyonu fotoğraflara da çok güzel yansıdı.',
    name: 'Fatma Demir',
    ceremony: 'Kızımın Nişanı',
    date: 'Şubat 2025',
    initials: 'FD',
  },
  {
    quote: 'Oğlumuzun söz törenini Adalina\'da düzenledik. Bilal Bey\'in organizasyona verdiği önem ve güler yüzlü yaklaşımı bizi çok etkiledi. Nurten Hanım\'ın hazırladığı özel ikram menüsü ise damaklarımızda iz bıraktı. Kolonsuz salon sayesinde tüm misafirler birbirini rahatça görebildi; mekanın altın tonlarındaki dekorasyonu törenimize ayrı bir şıklık kattı.',
    name: 'Hüseyin Çelik',
    ceremony: 'Oğlumuzun Söz Töreni',
    date: 'Mart 2025',
    initials: 'HÇ',
  },
  {
    quote: 'Nişan organizasyonumuz için birçok mekan gezdik ama Adalina\'yı görünce kararımızı hemen verdik. Bilal Bey tüm süreçte bize rehberlik etti, en küçük isteğimizi bile dikkate aldı. Yemekler ve tatlılar için Nurten Hanım\'a ayrıca teşekkür etmek istiyoruz; her şey tazeydi ve sunumu çok özenli yapılmıştı. Salon atmosferi misafirlerimizi büyüledi.',
    name: 'Ayşe Kara',
    ceremony: 'Kızımın Nişanı',
    date: 'Nisan 2025',
    initials: 'AK',
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.testi-item').forEach((el, i) => {
              setTimeout(() => el.classList.add('animate-fade-up'), i * 130);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-[#FAF8F5] border-t border-[#E8DDD6]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">
            Müşteri Yorumları
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
            Mutlu Çiftler Anlatıyor
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials?.map((t, i) => (
            <div
              key={t?.name}
              className="testi-item opacity-100 bg-white rounded-2xl p-8 border border-[#E8DDD6] shadow-warm-sm hover:shadow-warm-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 })?.map((_, si) => (
                    <svg key={si} className="w-4 h-4 text-primary fill-current" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                {/* Quote */}
                <p className="text-foreground/80 italic leading-relaxed text-sm font-light mb-6">
                  "{t?.quote}"
                </p>
              </div>
              {/* Author */}
              <div className="flex items-center gap-3 pt-5 border-t border-[#E8DDD6]">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-semibold text-xs flex-shrink-0">
                  {t?.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t?.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{t?.ceremony} • {t?.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}