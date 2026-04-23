'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Role } from '@/types';

const roleIcons: Record<Role, string> = {
  citizen: '🏘️',
  mafia: '🔪',
  doctor: '💊',
  inspector: '🔍',
};

export function EliminationResult() {
  const { t } = useLanguage();
  const { room, isHost, advancePhase, finalRolesMap } = useGame();

  if (!room) return null;

  const { lastEliminated } = room;
  const eliminatedRole = lastEliminated && finalRolesMap
    ? finalRolesMap[lastEliminated.id] ?? null
    : null;

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">⚖️</div>
        <h1 className="text-3xl font-black text-white mb-1">
          {t('elimination.title')}
        </h1>
      </div>

      {lastEliminated ? (
        <Card className="mb-6 text-center py-8 border-red-800/40 bg-red-950/10" glow="red">
          <div className="text-6xl mb-4">
            {eliminatedRole ? roleIcons[eliminatedRole] : '💀'}
          </div>
          <h2 className="text-2xl font-black text-white mb-2">
            {lastEliminated.name}
          </h2>
          <p className="text-gray-400 mb-3">
            {t('elimination.wasEliminated')}
          </p>
          {eliminatedRole && (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-game-card border border-game-border">
              <span>{roleIcons[eliminatedRole]}</span>
              <span className="font-semibold text-gray-200">
                {t('elimination.role')} {t(`role.${eliminatedRole}` as Parameters<typeof t>[0])}
              </span>
            </div>
          )}
        </Card>
      ) : (
        <Card className="mb-6 text-center py-8 border-game-border" glow="none">
          <div className="text-5xl mb-4">🤝</div>
          <p className="text-xl font-bold text-gray-300">{t('elimination.tie')}</p>
        </Card>
      )}

      {/* Alive players summary */}
      <Card className="mb-6 bg-game-surface/50">
        <div className="flex justify-between text-sm">
          <span className="text-game-muted">{t('day.alivePlayers')}</span>
          <span className="text-white font-bold">{room.aliveCount}</span>
        </div>
      </Card>

      {isHost && (
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={advancePhase}
        >
          {t('elimination.continue')}
        </Button>
      )}
    </div>
  );
}
