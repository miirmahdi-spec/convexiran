import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showSubtitle = true }) => {
  const sizeMap = {
    sm: { box: 'h-8 w-8', title: 'text-base', sub: 'text-[9px]' },
    md: { box: 'h-10 w-10', title: 'text-xl', sub: 'text-[10px]' },
    lg: { box: 'h-14 w-14', title: 'text-2xl', sub: 'text-xs' },
  };

  const { box, title, sub } = sizeMap[size];

  return (
    <div className={`flex items-center gap-3 select-none cursor-pointer ${className}`}>
      {/* Industrial Logo Icon Symbol */}
      <div className={`relative ${box} rounded-lg bg-[#1a1a1a] border border-white/15 flex items-center justify-center p-1 shadow-[0_0_15px_rgba(0,102,255,0.2)] overflow-hidden group`}>
        {/* Glow backdrop */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0066FF]/30 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
        
        {/* Geometric CI emblem icon */}
        <svg viewBox="0 0 100 100" className="w-full h-full relative z-10 fill-none">
          {/* C shape */}
          <path
            d="M 45 22 C 26 22, 18 34, 18 50 C 18 66, 26 78, 45 78 L 48 78 C 48 78, 30 74, 30 50 C 30 26, 48 22, 48 22 Z"
            fill="#3B82F6"
          />
          {/* Inner block */}
          <rect x="36" y="36" width="14" height="28" rx="3" fill="#64748B" />
          
          {/* Dot for I */}
          <rect x="56" y="22" width="14" height="10" rx="3" fill="#64748B" />
          {/* I stem */}
          <rect x="56" y="36" width="14" height="42" rx="3" fill="#3B82F6" />
          
          {/* Outer framing arc */}
          <path
            d="M 68 22 C 78 22, 82 30, 82 38"
            stroke="#64748B"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 68 78 C 78 78, 82 70, 82 62"
            stroke="#64748B"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Typography */}
      <div className="flex flex-col leading-tight">
        <span className={`font-bold tracking-tight text-white font-mono-tech ${title}`}>
          CONVEX IRAN
        </span>
        {showSubtitle && (
          <span className={`text-[#848282] font-mono-tech tracking-widest uppercase ${sub}`}>
            INDUSTRIAL AUTOMATION
          </span>
        )}
      </div>
    </div>
  );
};
