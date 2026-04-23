'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameContext } from '@/contexts/GameContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Lobby } from '@/components/game/Lobby';
import { RoleReveal } from '@/components/game/RoleReveal';
import { NightPhase } from '@/components/game/NightPhase';
import { DayPhase } from '@/components/game/DayPhase';
import { VotingPhase } from '@/components/game/VotingPhase';
import { EliminationResult } from '@/components/game/EliminationResult';
import { WinScreen } from '@/components/game/WinScreen';
import { EliminationOverlay } from '@/components/game/EliminationOverlay';
import { Button } from '@/components/ui/Button';

export default function RoomPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const {
    room,
    connectionState,
    showEliminatedOverlay,
    dismissEliminatedOverlay,
    error,
    clearError,
  } = useGameContext();

  // Redirect home if not in a room after initial load
  useEffect(() => {
    if (connectionState === 'idle') {
      router.replace('/');
    }
  }, [connectionState, router]);

  // Loading / connecting state
  if (connectionState === 'connecting' || (!room && connectionState !== 'error')) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] gap-4">
        <div className="w-10 h-10 rounded-full border-2 border-game-gold border-t-transparent animate-spin" />
        <p className="text-game-muted text-sm">{t('connection.connecting')}</p>
      </div>
    );
  }

  // Error / not in room
  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] gap-4">
        <div className="text-5xl mb-2">⚠️</div>
        <p className="text-gray-300 font-medium">
          {error ?? t('connection.notInRoom')}
        </p>
        <Button
          variant="secondary"
          onClick={() => { clearError(); router.push('/'); }}
        >
          {t('connection.goHome')}
        </Button>
      </div>
    );
  }

  // Night phase gets the stars background
  const isNight = room.phase === 'night';

  return (
    <>
      {/* Elimination overlay (personal — shown when THIS player is eliminated) */}
      {showEliminatedOverlay && (
        <EliminationOverlay onDismiss={dismissEliminatedOverlay} />
      )}

      {/* Phase-specific background tint */}
      {isNight && (
        <div className="fixed inset-0 pointer-events-none stars-bg opacity-30" />
      )}

      {/* Error toast */}
      {error && (
        <div
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-red-950/90 border border-red-800/60 text-red-300 text-sm max-w-xs text-center shadow-xl animate-slide-up cursor-pointer"
          onClick={clearError}
        >
          {error}
        </div>
      )}

      {/* Game phase components */}
      <div className="animate-fade-in">
        {room.phase === 'lobby' && <Lobby />}
        {room.phase === 'role-reveal' && <RoleReveal />}
        {room.phase === 'night' && <NightPhase />}
        {room.phase === 'day-discussion' && <DayPhase />}
        {room.phase === 'voting' && <VotingPhase />}
        {room.phase === 'elimination-result' && <EliminationResult />}
        {room.phase === 'win' && <WinScreen />}
      </div>
    </>
  );
}
