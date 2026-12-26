import React from 'react';
import { cliente } from '../config/applyClientConfig';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  compact = false,
  className = '',
}) => {
  const isLight = variant === 'light';
  const primaryColor = isLight ? '#FAF8F5' : 'var(--color-primary)';
  const accentColor = isLight ? '#D4BA9A' : 'var(--color-accent)';
  const mutedColor = isLight ? 'rgba(250, 248, 245, 0.78)' : 'var(--color-text-muted)';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {cliente.marca.logoUrl ? (
        <img
          src={cliente.marca.logoUrl}
          alt={cliente.marca.nombre}
          className="h-9 w-auto max-w-[140px] object-contain"
        />
      ) : (
        <>
          <svg
            width={compact ? 32 : 36}
            height={compact ? 32 : 36}
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle
              cx="24"
              cy="24"
              r="21.5"
              stroke={accentColor}
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            <path
              d="M24 8.5C18.8 15.2 18.8 32.8 24 39.5C29.2 32.8 29.2 15.2 24 8.5Z"
              stroke={primaryColor}
              strokeWidth="1.35"
            />
            <path
              d="M12.5 24C17.5 19.6 30.5 19.6 35.5 24C30.5 28.4 17.5 28.4 12.5 24Z"
              stroke={accentColor}
              strokeWidth="1.2"
            />
            <circle cx="24" cy="24" r="2.1" fill={accentColor} />
          </svg>

          <div className="flex flex-col leading-none">
            <span
              className="font-serif text-[1.45rem] font-semibold tracking-[0.18em]"
              style={{ color: primaryColor }}
            >
              {cliente.marca.nombre}
            </span>
            {!compact && cliente.marca.subtitulo && (
              <span
                className="mt-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.2em]"
                style={{ color: mutedColor }}
              >
                {cliente.marca.subtitulo}
              </span>
            )}
          </div>
        </>
      )}
    </div>
  );
};
