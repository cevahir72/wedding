import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function OurStory() {
  return (
    <section className="py-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
              Kuruluş Hikayemiz
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight mb-6 leading-tight">
              Bir Hayalin<br />Gerçeğe Dönüşmesi
            </h2>
            <div className="space-y-4 text-muted-foreground font-light leading-relaxed text-sm md:text-base">
              <p>
                Adalina Event Hall, iki ailenin bir araya geldiği, yüzük takıldığı, kına ateşinin yandığı o eşsiz anlara layık bir mekan yaratma hayaliyle doğdu. Ankara Etimesgut'un kalbinde, 2024 yılında kapılarını açan salonumuz, butik anlayışıyla her organizasyona özel bir dokunuş katıyor.
              </p>
              <p>
                Kolonsuz tasarımı ve yüksek tavanlarıyla 40 ila 100 kişilik organizasyonlara ev sahipliği yapan Adalina, misafirlerinizin her köşeden sahneyi net görebileceği, sizi her açıdan çerçeveleyecek bir atmosfer sunuyor.
              </p>
              <p>
                Aile sıcaklığıyla profesyonel hizmetin buluştuğu bu mekanda, her detay sizin için düşünülmüş, her an sizin için tasarlanmıştır.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-[#E8DDD6]">
              {[
              { value: '2024', label: 'Kuruluş Yılı' },
              { value: '100+', label: 'Mutlu Çift' },
              { value: '40–100', label: 'Kişi Kapasitesi' }]?.
              map((stat) =>
              <div key={stat?.label}>
                  <p className="font-serif text-3xl text-primary">{stat?.value}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-medium">{stat?.label}</p>
                </div>
              )}
            </div>
          </div>

          {/* Image bento */}
          <div className="grid grid-cols-2 gap-4 h-[520px]">
            <div className="relative rounded-2xl overflow-hidden row-span-2">
              <AppImage
                src="https://images.unsplash.com/photo-1730148920558-ebdd784ab774"
                alt="Adalina salon iç mekan — zarif masa düzeni, altın mumluklar ve çiçek aranjmanları"
                fill
                className="object-cover object-center" />
              
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_166fbad7c-1773062974686.png"
                alt="Nişan töreni dekorasyonu — beyaz ve altın renk paleti, çiçekli arka plan"
                fill
                className="object-cover object-center" />
              
            </div>
            <div className="relative rounded-2xl overflow-hidden">
              <AppImage
                src="https://img.rocket.new/generatedImages/rocket_gen_img_10dd03139-1777058004693.png"
                alt="Kına gecesi kutlaması — renkli ışıklar ve geleneksel dekorasyon"
                fill
                className="object-cover object-center" />
              
            </div>
          </div>
        </div>
      </div>
    </section>);

}