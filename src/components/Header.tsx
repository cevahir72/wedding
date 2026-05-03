'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';

const navLinks = [
  { label: 'Ana Sayfa', href: '/' },
  {
    label: 'Hizmetler',
    href: '/services',
    children: [
      { label: 'Söz Töreni', href: '/services/soz' },
      { label: 'Nişan Töreni', href: '/services/nisan' },
      { label: 'Kına Gecesi', href: '/services/kina' },
      { label: 'Toplantı & Etkinlik', href: '/services/toplanti' },
    ],
  },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Paketler', href: '/paketler' },
  { label: 'Hakkımızda', href: '/hakkimizda' },
  { label: 'İletişim', href: '/iletisim' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const topTextClass = scrolled ? 'text-foreground' : 'text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]';
  const topMutedTextClass = scrolled ? 'text-muted-foreground' : 'text-white/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]';
  const topHoverTextClass = scrolled ? 'hover:text-foreground' : 'hover:text-white';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FAF8F5]/92 backdrop-blur-md border-b border-[#E8DDD6]/80 shadow-warm-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 z-50">
            <AppLogo size={36} />
            <span className={`font-serif text-xl tracking-wide hidden sm:block transition-colors duration-200 ${topTextClass}`}>
              Adalina
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className={`hidden md:flex items-center gap-7 text-sm font-medium transition-colors duration-200 ${topMutedTextClass}`}>
            {navLinks?.slice(0, navLinks?.length - 1)?.map((link) =>
              link?.children ? (
                <div
                  key={link?.href}
                  className="relative group"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link?.href}
                    className={`transition-colors duration-200 flex items-center gap-1 ${topHoverTextClass}`}
                  >
                    {link?.label}
                    <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </Link>
                  {/* Dropdown */}
                  <div className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${servicesOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-1'}`}>
                    <div className="bg-white border border-[#E8DDD6] rounded-xl shadow-warm-md overflow-hidden min-w-[200px]">
                      {link?.children?.map((child) => (
                        <Link
                          key={child?.href}
                          href={child?.href}
                          className="block px-5 py-3 text-sm text-muted-foreground hover:text-foreground hover:bg-[#FAF8F5] transition-colors duration-150 border-b border-[#E8DDD6] last:border-0"
                        >
                          {child?.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link?.href}
                  href={link?.href}
                  className={`transition-colors duration-200 relative group ${topHoverTextClass}`}
                >
                  {link?.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                </Link>
              )
            )}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/iletisim"
              className="px-6 py-2.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest hover:bg-[#B8935A] transition-all duration-300 rounded-full shadow-gold"
            >
              Rezervasyon
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden z-50 w-11 h-11 flex items-center justify-center transition-colors duration-200 ${topTextClass}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-px bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </nav>
      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 md:hidden ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-[#FAF8F5]/96 backdrop-blur-xl" />
        <div className="relative h-full flex flex-col items-center justify-center gap-6 overflow-y-auto py-24">
          {navLinks?.map((link, i) =>
            link?.children ? (
              <div key={link?.href} className="flex flex-col items-center gap-3">
                <Link
                  href={link?.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-serif text-3xl text-foreground hover:text-primary transition-colors duration-200"
                >
                  {link?.label}
                </Link>
                <div className="flex flex-col items-center gap-2">
                  {link?.children?.map((child) => (
                    <Link
                      key={child?.href}
                      href={child?.href}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                    >
                      {child?.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link?.href}
                href={link?.href}
                onClick={() => setMenuOpen(false)}
                className="font-serif text-3xl text-foreground hover:text-primary transition-colors duration-200"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {link?.label}
              </Link>
            )
          )}
          <Link
            href="/iletisim"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-8 py-3 bg-primary text-primary-foreground text-sm font-semibold uppercase tracking-widest rounded-full shadow-gold hover:bg-[#B8935A] transition-all"
          >
            Rezervasyon
          </Link>
        </div>
      </div>
    </>
  );
}