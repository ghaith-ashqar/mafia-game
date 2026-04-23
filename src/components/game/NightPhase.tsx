'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PlayerCard } from './PlayerCard';
import { PublicPlayer } from '@/types';

export function NightPhase() {
  const { t } = useLanguage();
  const {
    room,
    myId,
    myRole,
    isAlive,
    alivePlayers,
    inspectorLog,
    submitNightAction,
  } = useGame();

  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!room) return null;

  const me = room.players.find(p => p.id === myId);

  const getTargetablePlayers = (): PublicPlayer[] => {
    if (myRole === 'mafia') {
      // Mafia can't target other mafia — but we don't know who else is mafia client-side
      // Server will validate; show all alive players except self
      return alivePlayers.filter(p => p.id !== myId);
    }
    if (myRole === 'doctor') {
      return alivePlayers; // Doctor can save anyone including self
    }
    if (myRole === 'inspector') {
      return alivePlayers.filter(p => p.id !== myId);
    }
    return [];
  };

  const targetablePlayers = getTargetablePlayers();
  const submittedCount = alivePlayers.filter(p => p.hasSubmittedNightAction).length;

  const handleSubmit = () => {
    if (!selectedTarget) return;
    submitNightAction(selectedTarget);
    setSubmitted(true);
  };

  const getRoleInstruction = () => {
    if (!myRole || myRole === 'citizen') return '';
    return t(`night.${myRole}.instruction` as Parameters<typeof t>[0]);
  };

  // Dead or citizen: waiting screen
  const showWaiting = !isAlive || myRole === 'citizen';

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      {/* Night header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🌙</div>
        <h1 className="text-3xl font-black text-white mb-1">
          {t('night.title')}
        </h1>
        <p className="text-game-muted text-sm">
          {t('night.round')} {room.round}
        </p>
      </div>

      {showWaiting ? (
        // Citizen / dead player waiting screen
        <Card className="text-center py-12">
          <div className="text-4xl mb-4">🌌</div>
          <p className="text-gray-300 font-medium mb-1">
            {!isAlive ? t('night.youAreDead') : t('night.citizen.waiting')}
          </p>
          <p className="text-game-muted text-sm">
            {!isAlive ? t('night.spectating') : t('night.citizen.subtitle')}
          </p>
          {/* Show progress */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-game-muted">
            <span className="w-2 h-2 rounded-full bg-game-muted/50 animate-pulse" />
            <span>{submittedCount} {t('night.waitingForActions')}</span>
          </div>
        </Card>
      ) : submitted ? (
        // Submitted — waiting for others
        <div>
          <Card className="text-center py-8 mb-4 border-green-800/40 bg-green-950/10">
            <div className="text-3xl mb-3">✅</div>
            <p className="text-green-400 font-medium">{t('night.submitted')}</p>
          </Card>
          {/* Action progress */}
          <div className="flex items-center justify-center gap-2 text-sm text-game-muted">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>{submittedCount} {t('night.waitingForActions')}</span>
          </div>

          {/* Inspector log */}
          {myRole === 'inspector' && inspectorLog.length > 0 && (
            <Card className="mt-4">
              <h3 className="text-yellow-400 font-semibold text-sm mb-3">
                🔍 {t('inspector.yourLog')}
              </h3>
              <div className="flex flex-col gap-2">
                {inspectorLog.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{entry.targetName}</span>
                    <span className={entry.isMafia ? 'text-red-400 font-semibold' : 'text-green-400'}>
                      {entry.isMafia ? `🔴 ${t('inspector.isMafia')}` : `🟢 ${t('inspector.notMafia')}`}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      ) : (
        // Role action UI
        <div>
          {/* Role banner */}
          <div className="text-center mb-6">
            <p className="text-gray-400 text-sm mb-1">{getRoleInstruction()}</p>
          </div>

          {/* Past inspector results */}
          {myRole === 'inspector' && inspectorLog.length > 0 && (
            <Card className="mb-4">
              <h3 className="text-yellow-400 font-semibold text-sm mb-2">
                🔍 {t('inspector.yourLog')}
              </h3>
              <div className="flex flex-col gap-1.5">
                {inspectorLog.map((entry, i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{entry.targetName}</span>
                    <span className={entry.isMafia ? 'text-red-400 font-semibold' : 'text-green-400'}>
                      {entry.isMafia ? `🔴 ${t('inspector.isMafia')}` : `🟢 ${t('inspector.notMafia')}`}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Target selection */}
          <div className="flex flex-col gap-2 mb-6">
            {targetablePlayers.map(player => (
              <PlayerCard
                key={player.id}
                player={player}
                isSelectable
                isSelected={selectedTarget === player.id}
                onSelect={setSelectedTarget}
              />
            ))}
          </div>

          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={!selectedTarget}
            onClick={handleSubmit}
          >
            {t('night.confirm')}
          </Button>
        </div>
      )}
    </div>
  );
}
