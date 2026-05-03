import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import AboutHero from '@/app/hakkimizda/components/AboutHero';
import OurStory from '@/app/hakkimizda/components/OurStory';
import OurValues from '@/app/hakkimizda/components/OurValues';
import VenueFeatures from '@/app/hakkimizda/components/VenueFeatures';
import AboutCta from '@/app/hakkimizda/components/AboutCta';

export const metadata: Metadata = {
  title: 'Hakkımızda | Ankara Nişan Salonu Adalina',
  description:
    'Ankara nişan salonu Adalina’yı tanıyın. Etimesgut söz mekanı, Ankara kına gecesi yeri ve butik nişan organizasyonu Ankara deneyimi.',
};

export default function HakkimizdaPage() {
  return (
    <>
      <Header />
      <main>
        <AboutHero />
        <OurStory />
        <OurValues />
        <VenueFeatures />
        <AboutCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
