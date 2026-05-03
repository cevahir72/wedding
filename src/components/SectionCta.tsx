import React from 'react';
import Link from 'next/link';

type SectionCtaTheme = 'dark' | 'light' | 'tint';

interface CtaAction {
  label: string;
  href: string;
  external?: boolean;
}

interface SectionCtaProps {
  eyebrow?: string;
  title: React.ReactNode;
  description: string;
  primaryAction: CtaAction;
  secondaryAction?: CtaAction;
  theme?: SectionCtaTheme;
}

const themeStyles: Record<SectionCtaTheme, {
  section: string;
  title: string;
  description: string;
  secondaryButton: string;
  decoration?: boolean;
}> = {
  dark: {
    section: 'py-20 bg-foreground text-white relative overflow-hidden',
    title: 'text-white',
    description: 'text-white/60',
    secondaryButton: 'border border-white/30 text-white hover:border-white/60 hover:bg-white/5',
    decoration: true,
  },
  light: {
    section: 'py-16 bg-[#FAF8F5] border-t border-[#E8DDD6]',
    title: 'text-foreground',
    description: 'text-muted-foreground',
    secondaryButton: 'border border-[#E8DDD6] text-foreground hover:border-primary hover:text-primary',
  },
  tint: {
    section: 'py-20 bg-[#F5EDE8]',
    title: 'text-foreground',
    description: 'text-muted-foreground',
    secondaryButton: 'border border-[#E8DDD6] bg-white text-foreground hover:border-primary hover:text-primary',
  },
};

function renderAction(action: CtaAction, className: string) {
  if (action.external) {
    return (
      <a
        href={action.href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {action.label}
      </a>
    );
  }

  return (
    <Link href={action.href} className={className}>
      {action.label}
    </Link>
  );
}

export default function SectionCta({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  theme = 'light',
}: SectionCtaProps) {
  const styles = themeStyles[theme];

  return (
    <section className={styles.section}>
      {styles.decoration ? (
        <>
          <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div
            className="absolute -top-24 -right-24 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #C9A96E 0%, transparent 70%)' }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #D4A5A5 0%, transparent 70%)' }}
          />
        </>
      ) : null}

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        {eyebrow ? (
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
            {eyebrow}
          </span>
        ) : null}
        <h2 className={`font-serif text-3xl md:text-5xl tracking-tight mb-5 ${styles.title}`}>
          {title}
        </h2>
        <p className={`font-light text-sm md:text-base leading-relaxed mb-10 max-w-xl mx-auto ${styles.description}`}>
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {renderAction(
            primaryAction,
            'px-8 py-3.5 bg-primary text-primary-foreground text-xs font-semibold uppercase tracking-widest rounded-full hover:bg-[#B8935A] transition-all duration-300 shadow-gold'
          )}
          {secondaryAction
            ? renderAction(
                secondaryAction,
                `px-8 py-3.5 text-xs font-semibold uppercase tracking-widest rounded-full transition-all duration-200 ${styles.secondaryButton}`
              )
            : null}
        </div>
      </div>
    </section>
  );
}