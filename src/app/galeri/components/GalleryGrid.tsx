'use client';

import React, { useState } from 'react';
import AppImage from '@/components/ui/AppImage';

const categories = ['Tümü', 'Söz', 'Nişan', 'Kına', 'Dekorasyon', 'Salon'];

const photos = [
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_14aafe509-1773111409651.png",
  alt: 'Söz töreni — beyaz çiçek aranjmanı ve altın mumluklar ile süslenmiş masa',
  category: 'Söz',
  span: 'col-span-1 row-span-2'
},
{
  src: "https://images.unsplash.com/photo-1570222151305-481f74891e14",
  alt: 'Nişan töreni — çiçekli büyük masa aranjmanı ve altın renk aksesuarlar',
  category: 'Nişan',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_10dd03139-1777058004693.png",
  alt: 'Kına gecesi — renkli ışıklar ve geleneksel kına dekorasyonu',
  category: 'Kına',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://images.unsplash.com/photo-1608551282961-0a40d84f6f5c",
  alt: 'Salon dekorasyonu — zarif masa düzeni, beyaz örtü ve taze çiçekler',
  category: 'Dekorasyon',
  span: 'col-span-2 row-span-1'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_10053ba13-1772177310208.png",
  alt: 'Nişan dekorasyonu — beyaz ve altın renk paleti, romantik mum ışığı',
  category: 'Nişan',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://images.unsplash.com/photo-1709883798472-cf0824b274e7",
  alt: 'Adalina salon iç mekan — kolonsuz geniş alan ve yüksek tavan',
  category: 'Salon',
  span: 'col-span-1 row-span-2'
},
{
  src: "https://images.unsplash.com/photo-1697630111450-68f7602aaa95",
  alt: 'Çiçek aranjmanı — taze beyaz güller ve yeşil yapraklar ile masa süslemesi',
  category: 'Dekorasyon',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1fca529ef-1777661816011.png",
  alt: 'Söz töreni salonu — genel görünüm, misafir masaları ve dekorasyon',
  category: 'Söz',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_1346c3f78-1772809967200.png",
  alt: 'Özel etkinlik düzeni — yuvarlak masalar ve şık aydınlatma',
  category: 'Nişan',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://images.unsplash.com/photo-1680490964562-60ee7fd82944",
  alt: 'Kına gecesi kutlaması — geleneksel kıyafetler ve renkli dekorasyon',
  category: 'Kına',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://images.unsplash.com/photo-1660946214570-f3b89e4eaed3",
  alt: 'Nişan pastası masası — beyaz pasta, çiçekler ve altın aksesuarlar',
  category: 'Nişan',
  span: 'col-span-1 row-span-1'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_10053ba13-1772177310208.png",
  alt: 'Söz töreni çiçek aranjmanı — pembe ve beyaz güller ile romantik dekor',
  category: 'Söz',
  span: 'col-span-1 row-span-1'
}];


export default function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState('Tümü');
  const [lightbox, setLightbox] = useState<{src: string;alt: string;} | null>(null);

  const filtered = activeCategory === 'Tümü' ? photos : photos.filter((p) => p.category === activeCategory);

  return (
    <section className="pb-24 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) =>
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
            activeCategory === cat ?
            'bg-primary text-primary-foreground shadow-gold' :
            'bg-white border border-[#E8DDD6] text-muted-foreground hover:border-primary hover:text-primary'}`
            }>
            
              {cat}
            </button>
          )}
        </div>

        {/* Masonry-style grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[220px]">
            {filtered.map((photo, i) =>
            <div
              key={`${photo.src}-${i}`}
              className={`relative overflow-hidden rounded-2xl cursor-pointer group ${photo.span}`}
              onClick={() => setLightbox({ src: photo.src, alt: photo.alt })}>
              
                <AppImage
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 33vw" />
              
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-2.5 py-1 rounded-full">
                    {photo.category}
                  </span>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#E8DDD6] bg-white px-6 py-16 text-center shadow-warm-sm">
            <h3 className="font-serif text-2xl text-foreground mb-3">Yeni kareler çok yakında burada olacak.</h3>
            <p className="text-sm text-muted-foreground font-light max-w-md mx-auto leading-relaxed">
              Bu kategori için fotoğraflar hazırlanıyor. Kısa süre içinde salonumuzdan ve organizasyonlarımızdan daha fazla görsel ekleyeceğiz.
            </p>
          </div>
        )}

        {/* Lightbox */}
        {lightbox &&
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 lightbox-overlay"
          onClick={() => setLightbox(null)}>
          
            <div className="relative max-w-4xl max-h-[90vh] w-full mx-4" onClick={(e) => e.stopPropagation()}>
              <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full h-full object-contain rounded-xl max-h-[85vh]" />
            
              <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all"
              aria-label="Kapat">
              
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        }
      </div>
    </section>);

}