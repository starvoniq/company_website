import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  variant?: 'light' | 'dark';
}

export const StarVoniqLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  variant = 'light',
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl',
  };

  const subSizes = {
    sm: 'text-[7.5px] tracking-[0.16em]',
    md: 'text-[8.5px] sm:text-[9px] tracking-[0.18em]',
    lg: 'text-[11px] tracking-[0.22em]',
  };

  const isDark = variant === 'dark';

  return (
    <Link to="/" className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* Official StarVoniq Emblem */}
      <div
        className={`relative ${iconSizes[size]} shrink-0 rounded-xl overflow-hidden border ${
          isDark
            ? 'border-white/20 bg-brand-navy group-hover:border-brand-gold'
            : 'border-slate-200 bg-brand-navy group-hover:border-brand-blue'
        } transition-transform duration-300 group-hover:scale-105`}
      >
        <img
          src="/images/starvoniq-emblem.png"
          alt="StarVoniq Logo Mark"
          className="w-full h-full object-cover"
        />
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <div className={`font-extrabold tracking-tight font-sans leading-none flex items-center ${titleSizes[size]}`}>
            <span className={`${isDark ? 'text-white group-hover:text-slate-100' : 'text-brand-navy group-hover:text-brand-blue'} transition-colors`}>
              Star
            </span>
            <span className="text-brand-blue">
              Voniq
            </span>
          </div>
          <span className={`font-bold uppercase ${isDark ? 'text-slate-400 group-hover:text-brand-gold' : 'text-brand-ink/70 group-hover:text-brand-blue'} mt-1 leading-none ${subSizes[size]} transition-colors`}>
            Building Connected Technology
          </span>
        </div>
      )}
    </Link>
  );
};

// Backwards compatibility export
export const ElevOneLogo = StarVoniqLogo;
export default StarVoniqLogo;
