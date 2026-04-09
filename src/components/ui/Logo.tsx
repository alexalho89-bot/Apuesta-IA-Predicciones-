import React from 'react';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  isCollapsed?: boolean;
}

export const Logo = ({ className, size = 'md', showText = true, isCollapsed = false }: LogoProps) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16'
  };

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn(
        "relative flex items-center justify-center shrink-0",
        sizes[size]
      )}>
        {/* Outer Glow */}
        <div className="absolute inset-0 bg-electric-blue/20 blur-xl rounded-full animate-pulse" />
        
        {/* Logo Mark */}
        <svg 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full relative z-10"
        >
          {/* Hexagonal Frame */}
          <path 
            d="M50 5L90 27.5V72.5L50 95L10 72.5V27.5L50 5Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            className="text-electric-blue/30"
          />
          
          {/* AI Circuit Pattern */}
          <circle cx="50" cy="50" r="8" fill="currentColor" className="text-neon-green" />
          <path 
            d="M50 42V20M50 58V80M42 50H20M58 50H80" 
            stroke="currentColor" 
            strokeWidth="4" 
            strokeLinecap="round"
            className="text-neon-green/50"
          />
          
          {/* Sports Pulse Line */}
          <path 
            d="M15 50H30L40 20L60 80L70 50H85" 
            stroke="currentColor" 
            strokeWidth="6" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-electric-blue"
          />
          
          {/* Lightning Accent */}
          <path 
            d="M45 35L55 45L45 55L55 65" 
            stroke="currentColor" 
            strokeWidth="3" 
            strokeLinecap="round"
            className="text-white"
          />
        </svg>
      </div>

      {(showText && !isCollapsed) && (
        <div className="flex flex-col">
          <span className={cn(
            "font-black italic tracking-tighter leading-none",
            size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-2xl' : 'text-lg'
          )}>
            WINNER<span className="text-electric-blue">PULSE</span>
          </span>
          <span className={cn(
            "font-bold text-neon-green tracking-[0.2em] uppercase",
            size === 'sm' ? 'text-[8px]' : 'text-[10px]'
          )}>
            AI ENGINE
          </span>
        </div>
      )}
    </div>
  );
};
