import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glow?: 'red' | 'gold' | 'none';
  onClick?: () => void;
}

export function Card({ children, className, glow = 'none', onClick }: CardProps) {
  const glowStyles = {
    none: '',
    red: 'shadow-[0_0_30px_rgba(139,0,0,0.25)] border-game-red/30',
    gold: 'shadow-[0_0_30px_rgba(212,175,55,0.2)] border-game-gold/30',
  };

  return (
    <div
      className={cn(
        'bg-game-card border border-game-border rounded-xl p-5',
        glowStyles[glow],
        onClick && 'cursor-pointer hover:border-game-muted transition-colors duration-200',
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
