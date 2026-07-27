import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  src?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showTagline = false, src = '/logo.svg' }) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-10 sm:h-12',
    lg: 'h-14 sm:h-16',
    xl: 'h-20 sm:h-24',
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative group flex items-center">
        <img
          src={src}
          alt="DJ GO MUSIC Logo"
          className={`${sizeClasses[size]} w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(0,230,118,0.3)]`}
        />
        {showTagline && (
          <span className="hidden sm:inline-block text-[10px] font-bold tracking-widest text-gray-400 uppercase ml-2 border-l border-white/20 pl-2.5">
            PEŞƏKAR DJ
          </span>
        )}
      </div>
    </div>
  );
};
