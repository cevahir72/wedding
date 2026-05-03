export default function MapSection() {
  return (
    <section className="py-12 bg-[#F5EDE8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-2xl overflow-hidden shadow-warm-md" style={{ filter: 'grayscale(30%) contrast(95%)' }}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d48990.123456!2d32.6897!3d39.9549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34e9a9e9e9e9e%3A0x9e9e9e9e9e9e9e9e!2sEtimesgut%2C%20Ankara!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
            width="100%"
            height="400"
            style={{ border: 0, display: 'block' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Adalina Event Hall Konum — Etimesgut, Ankara"
          />
        </div>
        <div className="mt-5 text-center">
          <a
            href="https://maps.google.com/?q=Etimesgut+Ankara"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline underline-offset-2"
          >
            Google Haritalar'da Aç
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}