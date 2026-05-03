import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import ContactHero from '@/app/contact/components/ContactHero';
import ContactForm from '@/app/contact/components/ContactForm';
import ContactInfo from '@/app/contact/components/ContactInfo';
import MapSection from '@/app/contact/components/MapSection';

export const metadata: Metadata = {
  title: 'İletişim | Etimesgut Söz Mekanı ve Nişan Salonu',
  description:
    'Ankara nişan salonu, Etimesgut söz mekanı ve Ankara kına gecesi yeri için iletişime geçin. Butik nişan organizasyonu Ankara teklifi alın.',
};

export default function IletisimPage() {
  return (
    <>
      <Header />
      <main>
        <ContactHero />
        <section className="py-16 bg-[#FAF8F5]">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
              <div className="lg:col-span-3">
                <ContactForm />
              </div>
              <div className="lg:col-span-2">
                <ContactInfo />
              </div>
            </div>
          </div>
        </section>
        <MapSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
