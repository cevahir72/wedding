'use client';

import React, { useState } from 'react';

type FormState = {
  name: string;
  phone: string;
  email: string;
  ceremonyType: string;
  date: string;
  guestCount: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  phone: '',
  email: '',
  ceremonyType: '',
  date: '',
  guestCount: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Mock submit handler — connect to backend/email service here
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setForm(initialForm);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl p-10 border border-[#E8DDD6] shadow-warm-sm text-center">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mx-auto mb-5">
          <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-serif text-2xl text-foreground mb-3">Teşekkür ederiz, talebiniz bize ulaştı.</h3>
        <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-sm mx-auto mb-6">
          Paylaştığınız bilgiler doğrultusunda teklifinizi hazırlayıp en kısa sürede sizinle iletişime geçeceğiz. Dilerseniz bu arada WhatsApp hattımızdan da bize ulaşabilirsiniz.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-sm text-primary font-semibold underline underline-offset-2 hover:no-underline"
        >
          Yeni Talep Gönder
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-8 md:p-10 border border-[#E8DDD6] shadow-warm-sm">
      <h2 className="font-serif text-2xl text-foreground mb-2">Teklif Talep Formu</h2>
      <p className="text-muted-foreground text-sm font-light mb-8">Aşağıdaki bilgileri paylaşın, etkinliğinize uygun teklifimizi size hazırlayalım.</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name + Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Ad Soyad *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Adınız Soyadınız"
              className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Telefon *
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="0500 000 00 00"
              className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            E-posta *
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            placeholder="ornek@email.com"
            className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        {/* Event type + Guest count */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Etkinlik Türü *
            </label>
            <select
              name="ceremonyType"
              value={form.ceremonyType}
              onChange={handleChange}
              required
              className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled>Seçiniz</option>
              <option value="soz">Söz Organizasyonu</option>
              <option value="nisan">Nişan Organizasyonu</option>
              <option value="kina">Kına Gecesi</option>
              <option value="toplanti">Toplantı & Kurumsal Etkinlik</option>
              <option value="diger">Diğer</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Tahmini Kişi Sayısı
            </label>
            <select
              name="guestCount"
              value={form.guestCount}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm focus:border-primary focus:outline-none transition-colors appearance-none cursor-pointer"
            >
              <option value="" disabled>Seçiniz</option>
              <option value="20-40">20–40 kişi</option>
              <option value="40-60">40–60 kişi</option>
              <option value="60-80">60–80 kişi</option>
              <option value="80-100">80–100 kişi</option>
              <option value="100+">100+ kişi</option>
            </select>
          </div>
        </div>

        {/* Date */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Tarih
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm focus:border-primary focus:outline-none transition-colors"
          />
        </div>

        {/* Message */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
            Mesaj
          </label>
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={4}
            placeholder="Etkinliğinizle ilgili detayları ve özel taleplerinizi paylaşabilirsiniz..."
            className="w-full bg-transparent border-b border-[#E8DDD6] py-2.5 text-foreground text-sm placeholder:text-muted-foreground/50 focus:border-primary focus:outline-none transition-colors resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest rounded-full hover:bg-[#B8935A] transition-all duration-300 shadow-gold disabled:opacity-60 disabled:cursor-not-allowed mt-2"
        >
          {loading ? 'Gönderiliyor...' : 'Talep Gönder'}
        </button>
      </form>
    </div>
  );
}