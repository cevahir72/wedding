import React from 'react';
import AppImage from '@/components/ui/AppImage';

export default function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-end overflow-hidden">
      <AppImage
        src="https://img.rocket.new/generatedImages/rocket_gen_img_120cd40ad-1772503345544.png"
        alt="Adalina Event Hall — yüksek tavanlı, kolonsuz butik salon iç mekan görünümü, altın aydınlatma"
        fill
        className="object-cover object-center"
        priority />
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#2A2520]/80 via-[#2A2520]/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4 block">
          Hikayemiz
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-white tracking-tight max-w-2xl leading-tight">
          Hakkımızda
        </h1>
        <p className="mt-5 text-white/70 font-light text-base md:text-lg max-w-xl leading-relaxed">
          2024'te Ankara Etimesgut'ta açılan Adalina, her özel anı kalıcı bir anıya dönüştürmek için kuruldu.
        </p>
      </div>
    </section>);

}