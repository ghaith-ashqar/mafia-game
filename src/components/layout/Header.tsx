'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const { t } = useLanguage();
  const { room, phase, round, leaveRoom } = useGame();

  const phaseLabel = phase ? t(`phase.${phase}` as Parameters<typeof t>[0]) : '';

  return (
    <header className="fixed top-0 start-0 end-0 z-40 flex items-center justify-between px-4 py-3 bg-game-bg/90 backdrop-blur-sm border-b border-game-border">
      <div className="flex items-center gap-3">
        <span className="font-bold text-lg text-game-gold animate-glow-gold tracking-wide">
          {t('app.title')}
        </span>
        {room && phase && phase !== 'lobby' && (
          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-game-card border border-game-border text-gray-300">
            {phaseLabel}
            {(phase === 'night' || phase === 'day-discussion' || phase === 'voting') && round > 0 && (
              <span className="text-game-muted">· {round}</span>
            )}
          </span>
        )}
      </div>

      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        {room && (
          <button
            onClick={leaveRoom}
            className="text-game-muted hover:text-white text-sm transition-colors px-2 py-1"
            title="Leave room"
          >
            ✕
          </button>
        )}
      </div>
    </header>
  );
}
