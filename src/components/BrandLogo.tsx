import React from 'react';
import { useTranslation } from '../lib/i18n';

interface BrandLogoProps {
  flagSize?: number; // approx 28-36px
  showTag?: boolean;
  showSubtitle?: boolean;
  textColor?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  flagSize = 28,
  showTag = true,
  showSubtitle = true,
  textColor,
  className = ''
}) => {
  const { t } = useTranslation();

  return (
    <div className={`inline-flex items-center gap-2.5 select-none shrink-0 min-w-0 ${className}`}>
      {/* Indian flag 🇮🇳 as the verified visual brand logo/icon */}
      <span 
        id="bharat-sahayak-flag-logo"
        className="shrink-0 leading-none inline-flex items-center justify-center transition-transform group-hover:scale-105"
        style={{ fontSize: `${flagSize}px`, width: `${flagSize}px`, height: `${flagSize}px` }}
        role="img" 
        aria-label="India Flag"
      >
        🇮🇳
      </span>

      {/* Brand title & sub-label */}
      <div className="flex flex-col justify-center min-w-0">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className={`text-lg sm:text-xl font-extrabold tracking-tight leading-none ${textColor || 'text-stone-900 dark:text-stone-100'}`}>
            {t.appName}
          </span>
          {showTag && (
            <span className="shrink-0 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/80 leading-none">
              Civic-Tech
            </span>
          )}
        </div>
        {showSubtitle && (
          <p className="text-[11px] text-stone-500 dark:text-stone-400 hidden sm:block leading-tight mt-0.5 font-medium truncate">
            National Welfare Delivery Companion
          </p>
        )}
      </div>
    </div>
  );
};
