import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

interface ServiceDetailProps {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  capacity: string;
  duration: string;
  imageLeft: boolean;
  ctaText?: string;
}

export default function ServiceDetail({
  id,
  title,
  subtitle,
  description,
  image,
  imageAlt,
  features,
  capacity,
  duration,
  imageLeft,
  ctaText = 'Teklif Al',
}: ServiceDetailProps) {
  const imgCol = (
    <div className="relative overflow-hidden rounded-2xl aspect-[4/3] md:aspect-auto md:min-h-[480px] group">
      <AppImage
        src={image}
        alt={imageAlt}
        fill
        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      {/* Spec badges */}
      <div className="absolute bottom-6 left-6 flex gap-3">
        <span className="bg-white/90 backdrop-blur-sm text-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
          {capacity}
        </span>
        <span className="bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-semibold px-3 py-1.5 rounded-full">
          {duration}
        </span>
      </div>
    </div>
  );

  const textCol = (
    <div className="flex flex-col justify-center py-4">
      <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">{subtitle}</span>
      <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight mb-5">{title}</h2>
      <p className="text-muted-foreground font-light leading-relaxed mb-8 text-sm md:text-base">{description}</p>
      <ul className="space-y-3 mb-8">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-foreground/80">
            <span className="mt-0.5 w-5 h-5 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
              <svg className="w-3 h-3 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            {f}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="px-6 py-3 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest rounded-full hover:bg-[#B8935A] transition-all duration-300 shadow-gold"
        >
          {ctaText}
        </Link>
        <a
          href="https://wa.me/905001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 border border-[#E8DDD6] text-foreground text-xs font-semibold uppercase tracking-widest rounded-full hover:border-primary hover:text-primary transition-all duration-200"
        >
          WhatsApp
        </a>
      </div>
    </div>
  );

  return (
    <section
      id={id}
      className="py-16 border-b border-[#E8DDD6] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {imageLeft ? (
            <>
              {imgCol}
              {textCol}
            </>
          ) : (
            <>
              <div className="md:order-2">{imgCol}</div>
              <div className="md:order-1">{textCol}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}