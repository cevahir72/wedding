import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import GalleryHero from '@/app/galeri/components/GalleryHero';
import GalleryGrid from '@/app/galeri/components/GalleryGrid';

export default function GaleriPage() {
  return (
    <>
      <Header />
      <main>
        <GalleryHero />
        <GalleryGrid />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
