import React from 'react';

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
  const primaryColor = isLight ? '#FAF8F5' : '#1E1B18';
  const accentColor = isLight ? '#C6AD8F' : '#9E7F5B';
  const mutedColor = isLight ? 'rgba(250, 248, 245, 0.72)' : '#625A52';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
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
          strokeWidth="1"
          strokeOpacity="0.65"
        />
        <path
          d="M24 8.5C18.8 15.2 18.8 32.8 24 39.5C29.2 32.8 29.2 15.2 24 8.5Z"
          stroke={primaryColor}
          strokeWidth="1.25"
        />
        <path
          d="M12.5 24C17.5 19.6 30.5 19.6 35.5 24C30.5 28.4 17.5 28.4 12.5 24Z"
          stroke={accentColor}
          strokeWidth="1.15"
        />
        <circle cx="24" cy="24" r="2" fill={accentColor} />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className="font-serif text-[1.6rem] font-medium tracking-[0.22em]"
          style={{ color: primaryColor }}
        >
          ELÉA
        </span>
        {!compact && (
          <span
            className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.24em]"
            style={{ color: mutedColor }}
          >
            Medicina Estética &amp; Bienestar
          </span>
        )}
      </div>
    </div>
  );
};
