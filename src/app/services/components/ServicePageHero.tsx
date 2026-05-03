import React from 'react';
import AppImage from '@/components/ui/AppImage';

interface ServicePageHeroProps {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
}

export default function ServicePageHero({ title, subtitle, image, imageAlt }: ServicePageHeroProps) {
  return (
    <section className="relative min-h-[55vh] flex items-end overflow-hidden">
      <AppImage
        src={image}
        alt={imageAlt}
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#2A2520]/80 via-[#2A2520]/30 to-transparent" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40">
        <span className="text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4 block">
          Hizmetlerimiz
        </span>
        <h1 className="font-serif text-5xl md:text-7xl text-white tracking-tight max-w-2xl leading-tight">
          {title}
        </h1>
        <p className="mt-4 text-white/70 font-light text-base md:text-lg max-w-xl leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
