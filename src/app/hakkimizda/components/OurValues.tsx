import React from 'react';

const values = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
      </svg>
    ),
    title: 'Aile Sıcaklığı',
    description: 'Her çifti ve ailesini kendi ailemiz gibi karşılıyor, organizasyon sürecinde yanlarında oluyoruz.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: 'Özel Tasarım',
    description: 'Standart paketlerin ötesinde, her organizasyon için özgün dekor ve konsept tasarlıyoruz.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Detaylara Özen',
    description: 'Çiçek aranjmanından masa düzenine, ışıklandırmadan müziğe kadar her detay titizlikle planlanır.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 01-6.364 0M21 12a9 9 0 11-18 0 9 9 0 0118 0zM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75zm-.375 0h.008v.015h-.008V9.75zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75zm-.375 0h.008v.015h-.008V9.75z" />
      </svg>
    ),
    title: 'Mutlu Anlar',
    description: 'Amacımız tek: Siz ve sevdikleriniz o günü hayatınızın en güzel anısı olarak hatırlasın.',
  },
];

export default function OurValues() {
  return (
    <section className="py-20 bg-[#F5EDE8]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3 block">
            Değerlerimiz
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground tracking-tight">
            Bizi Biz Yapan
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E8DDD6] rounded-2xl overflow-hidden">
          {values?.map((val, i) => (
            <div
              key={val?.title}
              className={`p-8 flex flex-col gap-4 bg-white hover:bg-[#FAF8F5] transition-colors duration-300 ${
                i < values?.length - 1 ? 'border-b lg:border-b-0 lg:border-r border-[#E8DDD6]' : ''
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#F5EDE8] flex items-center justify-center text-primary">
                {val?.icon}
              </div>
              <h3 className="font-serif text-xl text-foreground">{val?.title}</h3>
              <p className="text-sm text-muted-foreground font-light leading-relaxed">{val?.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
