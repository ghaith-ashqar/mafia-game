import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled,
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-game-bg disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] select-none';

  const variants = {
    primary:
      'bg-game-red hover:bg-game-red-light text-white focus:ring-game-red-light shadow-lg shadow-red-900/30 hover:shadow-red-800/50',
    secondary:
      'bg-game-card border border-game-border hover:border-game-muted text-white focus:ring-game-border hover:bg-game-slate',
    danger:
      'bg-red-900 hover:bg-red-800 text-white focus:ring-red-700 shadow-lg shadow-red-950/30',
    ghost:
      'bg-transparent hover:bg-game-card text-game-muted hover:text-white border border-transparent hover:border-game-border focus:ring-game-border',
    gold:
      'bg-game-gold hover:bg-game-gold-light text-black font-bold focus:ring-game-gold shadow-lg shadow-yellow-900/30 hover:shadow-yellow-700/50',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2',
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
