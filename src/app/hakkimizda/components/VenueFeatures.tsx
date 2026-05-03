import React from 'react';

const features = [
{ label: 'Kolonsuz Salon', desc: 'Tüm misafirleriniz sahneyi engelsiz görebilir.' },
{ label: 'Yüksek Tavan', desc: '4.5 metre tavan yüksekliğiyle görkemli bir atmosfer.' },
{ label: '40–100 Kişi', desc: 'Küçük aile töreni ya da büyük nişan, her ölçeğe uygun.' },
{ label: 'Özel Otopark', desc: 'Misafirleriniz için ücretsiz kapalı otopark imkânı.' },
{ label: 'Klima & Isıtma', desc: 'Her mevsim konforlu bir ortam garantisi.' },
{ label: 'Engelsiz Erişim', desc: 'Engelli misafirler için tam erişilebilir tasarım.' }];


export default function VenueFeatures() {
  return (
    <section className="py-20 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
              Salon Özellikleri
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight mb-10 leading-tight">
              Tasarlandığı Gibi<br />Mükemmel
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {features?.map((f) =>
              <div key={f?.label} className="flex items-start gap-4 p-5 rounded-xl bg-white border border-[#E8DDD6] hover:border-primary/40 transition-colors duration-200">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F5EDE8] flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{f?.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 font-light">{f?.desc}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Asymmetric image block */}
          <div className="relative h-[500px]">
            <div className="absolute top-0 right-0 w-[75%] h-[65%] rounded-2xl overflow-hidden">
              <img
                src="https://img.rocket.new/generatedImages/rocket_gen_img_152293d04-1777661819775.png"
                alt="Adalina salon — kolonsuz geniş alan, yüksek tavan ve zarif aydınlatma"
                className="w-full h-full object-cover" />
              
            </div>
            <div className="absolute bottom-0 left-0 w-[60%] h-[55%] rounded-2xl overflow-hidden border-4 border-[#FAF8F5]">
              <img
                src="https://images.unsplash.com/photo-1712944827105-e5322de767c9"
                alt="Salon dekorasyonu — çiçekli masa aranjmanı ve romantik mum ışığı"
                className="w-full h-full object-cover" />
              
            </div>
            {/* Floating badge */}
            <div className="absolute bottom-[30%] right-0 bg-primary text-primary-foreground px-5 py-3 rounded-xl shadow-lg">
              <p className="font-serif text-2xl">2024</p>
              <p className="text-xs font-medium opacity-80">Açılış Yılı</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

}