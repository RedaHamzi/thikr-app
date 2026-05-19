import React from 'react';
import { useTranslation } from 'react-i18next';

interface IslamicHeaderProps {
  title?: string;
  subtitle?: string;
  compact?: boolean;
}

export default function IslamicHeader({ title, subtitle, compact = false }: IslamicHeaderProps) {
  const { t } = useTranslation();

  return (
    <header
      className={`relative flex flex-col items-center justify-center overflow-hidden
        ${compact ? 'py-4' : 'py-6'}`}
      style={{ background: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 50%, #1B5E20 100%)' }}
    >
      {/* Decorative geometric pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              45deg,
              rgba(212,175,55,0.3) 0px,
              rgba(212,175,55,0.3) 1px,
              transparent 1px,
              transparent 20px
            ),
            repeating-linear-gradient(
              -45deg,
              rgba(212,175,55,0.3) 0px,
              rgba(212,175,55,0.3) 1px,
              transparent 1px,
              transparent 20px
            )
          `,
        }}
      />

      {/* Decorative arcs */}
      <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none">
        <svg
          viewBox="0 0 400 40"
          className="w-full opacity-20"
          preserveAspectRatio="none"
        >
          {[0, 50, 100, 150, 200, 250, 300, 350].map(x => (
            <path
              key={x}
              d={`M ${x} 0 Q ${x + 25} 30 ${x + 50} 0`}
              fill="none"
              stroke="#D4AF37"
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4">
        {/* Arabic calligraphy decoration */}
        <div className="text-islamic-gold-light text-xs mb-1 opacity-80 font-arabic tracking-widest">
          ✦ ✦ ✦
        </div>

        <h1
          className={`font-arabic text-white font-bold leading-tight
            ${compact ? 'text-2xl' : 'text-3xl'}`}
          dir="rtl"
        >
          {title || t('app.title')}
        </h1>

        {!compact && (
          <p className="text-islamic-gold-light text-sm mt-1 font-arabic opacity-90" dir="rtl">
            {subtitle || t('app.subtitle')}
          </p>
        )}

        {/* Bottom decoration */}
        <div className="flex items-center justify-center gap-2 mt-2">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-islamic-gold opacity-60" />
          <div className="text-islamic-gold text-xs">◆</div>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-islamic-gold opacity-60" />
        </div>
      </div>
    </header>
  );
}
