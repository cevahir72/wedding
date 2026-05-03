import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import PricingHero from '@/app/paketler/components/PricingHero';
import PricingTiers from '@/app/paketler/components/PricingTiers';
import PricingFaq from '@/app/paketler/components/PricingFaq';
import PricingCta from '@/app/paketler/components/PricingCta';

export const metadata: Metadata = {
  title: 'Paketler | Butik Nişan Organizasyonu Ankara',
  description:
    'Butik nişan organizasyonu Ankara paketleriyle Ankara nişan salonu, Etimesgut söz mekanı ve kına gecesi yeri seçeneklerini inceleyin.',
};

export default function PaketlerPage() {
  return (
    <>
      <Header />
      <main>
        <PricingHero />
        <PricingTiers />
        <PricingFaq />
        <PricingCta />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
