'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';

interface EliminationOverlayProps {
  onDismiss: () => void;
}

export function EliminationOverlay({ onDismiss }: EliminationOverlayProps) {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-overlay-in">
      {/* Dark backdrop with radial red glow */}
      <div className="absolute inset-0 bg-black/95">
        <div className="absolute inset-0 bg-radial-red animate-pulse-red" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 animate-shake">
        {/* Skull icon */}
        <div className="text-8xl mb-6 animate-float">💀</div>

        {/* Main message */}
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3 leading-tight tracking-wide">
          {t('eliminated.title')}
        </h1>

        {/* Secondary message */}
        <p className="text-game-red-light text-xl font-semibold mb-12 tracking-widest uppercase">
          {t('eliminated.subtitle')}
        </p>

        {/* Red glow line */}
        <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-game-red-light to-transparent mx-auto mb-10" />

        {/* Dismiss button */}
        <Button
          variant="secondary"
          size="lg"
          onClick={onDismiss}
          className="border-red-800/60 hover:border-red-600 text-gray-300"
        >
          {t('eliminated.dismiss')}
        </Button>
      </div>
    </div>
  );
}
