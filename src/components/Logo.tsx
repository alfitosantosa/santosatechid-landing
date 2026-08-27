import React from 'react';

interface LogoProps {
  variant?: 'full' | 'emblem' | 'compact';
  theme?: 'blue' | 'white' | 'dark';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const SantosaLogoEmblem: React.FC<{
  className?: string;
  fillColor?: string;
  size?: number;
}> = ({ className = '', fillColor = '#3b66ff', size = 40 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 transition-transform duration-300 ${className}`}
    >
      {/* 
        Santosa Tech Indonesia ST Monogram:
        Composed of modular rounded rectangular blocks forming the S-T geometric cipher
      */}
      {/* Top horizontal bar of S */}
      <rect x="34" y="16" width="48" height="18" rx="5" fill={fillColor} />
      
      {/* Top left vertical segment */}
      <rect x="16" y="24" width="18" height="34" rx="5" fill={fillColor} />
      
      {/* Middle horizontal bridge connecting to T */}
      <rect x="34" y="50" width="44" height="18" rx="5" fill={fillColor} />
      
      {/* Right extension top of T */}
      <rect x="80" y="50" width="30" height="18" rx="5" fill={fillColor} />
      
      {/* Vertical stem of T (right side) */}
      <rect x="64" y="60" width="18" height="36" rx="5" fill={fillColor} />
      
      {/* Bottom loop left side */}
      <rect x="16" y="52" width="18" height="34" rx="5" fill={fillColor} />
      
      {/* Bottom horizontal bar of S */}
      <rect x="34" y="86" width="34" height="18" rx="5" fill={fillColor} />
    </svg>
  );
};

export const SantosaLogo: React.FC<LogoProps> = ({
  variant = 'full',
  theme = 'blue',
  size = 'md',
  className = '',
}) => {
  const isDarkBg = theme === 'dark' || theme === 'white';
  const emblemColor = theme === 'white' ? '#FFFFFF' : '#3b66ff';
  
  const emblemSizes = {
    sm: 30,
    md: 40,
    lg: 52,
    xl: 64,
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
    xl: 'text-3xl',
  };

  const subTextSizes = {
    sm: 'text-xs',
    md: 'text-base',
    lg: 'text-xl',
    xl: 'text-2xl',
  };

  return (
    <div id="santosa-brand-logo" className={`flex items-center gap-3 select-none ${className}`}>
      <div className="relative group">
        <SantosaLogoEmblem
          size={emblemSizes[size]}
          fillColor={emblemColor}
          className="group-hover:scale-105"
        />
      </div>

      {variant !== 'emblem' && (
        <div className="flex flex-col justify-center leading-tight">
          <span
            className={`font-bold tracking-tight ${textSizes[size]} ${
              isDarkBg ? 'text-white' : 'text-blue-500'
            }`}
            style={{ letterSpacing: '-0.02em' }}
          >
            Santosa Tech
          </span>
          <span
            className={`font-bold tracking-tight ${subTextSizes[size]} ${
              isDarkBg ? 'text-slate-100' : 'text-blue-500'
            }`}
            style={{ letterSpacing: '-0.02em' }}
          >
            Indonesia
          </span>
        </div>
      )}
    </div>
  );
};

export default SantosaLogo;
