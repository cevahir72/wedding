import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from '@/app/components/HeroSection';
import VenueHighlights from '@/app/components/VenueHighlights';
import WhyAdalina from '@/app/components/WhyAdalina';
import ServicesOverview from '@/app/components/ServicesOverview';
import TestimonialsSection from '@/app/components/TestimonialsSection';
import CtaStrip from '@/app/components/CtaStrip';

export const metadata: Metadata = {
  title: 'Ankara Nişan Salonu | Adalina Event Hall',
  description:
    'Ankara nişan salonu arayanlara Etimesgut söz mekanı, Ankara kına gecesi yeri ve butik nişan organizasyonu Ankara seçenekleri sunuyoruz.',
};

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <VenueHighlights />
        <WhyAdalina />
        <ServicesOverview />
        <TestimonialsSection />
        <CtaStrip />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}