import React, { useState } from 'react';
import { EditorialPlateSpec } from '../types/store';

interface StudioMediaProps {
  src?: string;
  alt: string;
  editorialPlate?: EditorialPlateSpec;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
}

export const StudioMedia: React.FC<StudioMediaProps> = ({
  src,
  alt,
  editorialPlate,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFECE5] ${className}`}>
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={imgClassName}
        />
      </div>
    );
  }

  const plate: EditorialPlateSpec = editorialPlate ?? {
    silhouette: 'tunic',
    primaryHex: '#2B3A35',
    accentHex: '#C4B399',
    weaveLabel: 'UROOJ AWAIS ATELIER EDITION',
    editionCode: 'UA-STUDIO',
  };

  return (
    <div
      className={`relative overflow-hidden bg-[#EFECE5] flex flex-col justify-between p-6 select-none ${className}`}
      aria-label={alt}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`weave-${plate.editionCode}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 12 0 L 0 0 0 12"
              fill="none"
              stroke={plate.accentHex}
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#weave-${plate.editionCode})`} />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#5E5850]">
        <span>{plate.editionCode}</span>
        <span>Atelier Plate</span>
      </div>

      <div className="relative z-10 flex items-center justify-center my-auto py-4">
        <svg
          viewBox="0 0 180 220"
          className="w-40 h-48 drop-shadow-sm"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {plate.silhouette === 'bandhgala' ? (
            <g>
              <path
                d="M62 28 L90 22 L118 28 L142 52 L134 114 L126 114 L124 72 L124 190 L94 190 L94 128 L86 128 L86 190 L56 190 L56 72 L46 114 L38 114 L38 52 Z"
                fill={plate.primaryHex}
              />
              <path
                d="M78 24 L90 36 L102 24"
                stroke={plate.accentHex}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line x1="90" y1="36" x2="90" y2="148" stroke={plate.accentHex} strokeWidth="1.2" />
              <circle cx="90" cy="58" r="2.2" fill={plate.accentHex} />
              <circle cx="90" cy="80" r="2.2" fill={plate.accentHex} />
              <circle cx="90" cy="102" r="2.2" fill={plate.accentHex} />
              <circle cx="90" cy="124" r="2.2" fill={plate.accentHex} />
            </g>
          ) : (
            <g>
              <path
                d="M64 26 L90 32 L116 26 L146 58 L138 122 L124 120 L124 78 L126 194 L54 194 L56 78 L42 120 L34 118 L34 58 Z"
                fill={plate.primaryHex}
              />
              <path
                d="M78 30 L90 64 L102 30"
                stroke={plate.accentHex}
                strokeWidth="2"
                fill="none"
              />
              <path
                d="M62 184 H118"
                stroke={plate.accentHex}
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            </g>
          )}
        </svg>
      </div>

      <div className="relative z-10 border-t border-[#DCD6CA] pt-3 flex items-center justify-between gap-2">
        <span className="text-[11px] tracking-[0.12em] uppercase text-[#5E5850] truncate">
          {fallbackTitle || plate.weaveLabel}
        </span>
        <span
          className="w-3.5 h-3.5 rounded-full shrink-0 border border-black/15"
          style={{ backgroundColor: plate.primaryHex }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
};
