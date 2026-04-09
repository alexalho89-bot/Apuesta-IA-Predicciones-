import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'neon' | 'blue' | 'outline';
  className?: string;
}

export const Badge = ({ children, variant = 'default', className }: BadgeProps) => {
  const variants = {
    default: 'bg-surface-light text-white',
    neon: 'bg-neon-green/10 text-neon-green border border-neon-green/20',
    blue: 'bg-electric-blue/10 text-electric-blue border border-electric-blue/20',
    outline: 'border border-white/20 text-white/60'
  };

  return (
    <span className={cn('px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider', variants[variant], className)}>
      {children}
    </span>
  );
};
