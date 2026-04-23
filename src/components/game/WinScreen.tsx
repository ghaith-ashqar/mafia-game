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

const roleColors: Record<Role, string> = {
  citizen: 'text-blue-400',
  mafia: 'text-red-400',
  doctor: 'text-green-400',
  inspector: 'text-yellow-400',
};

export function WinScreen() {
  const { t } = useLanguage();
  const { room, isHost, finalRolesMap, restartGame } = useGame();

  if (!room) return null;

  const winner = room.winner;
  const isTownWin = winner === 'town';

  const deadCount = room.players.filter(p => !p.isAlive).length;

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      {/* Win banner */}
      <div
        className={`relative rounded-2xl p-8 text-center mb-6 overflow-hidden border ${
          isTownWin
            ? 'border-blue-700/40 bg-blue-950/20'
            : 'border-red-800/40 bg-red-950/20'
        }`}
      >
        <div
          className={`absolute inset-0 ${
            isTownWin ? 'bg-radial-gold' : 'bg-radial-red'
          } opacity-60`}
        />
        <div className="relative z-10">
          <div className="text-6xl mb-4 animate-float">
            {isTownWin ? '🏆' : '🔪'}
          </div>
          <h1
            className={`text-4xl font-black mb-3 ${
              isTownWin ? 'text-game-gold animate-glow-gold' : 'text-red-300'
            }`}
          >
            {isTownWin ? t('win.townWins') : t('win.mafiaWins')}
          </h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            {isTownWin ? t('win.townMessage') : t('win.mafiaMessage')}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <Card className="text-center">
          <p className="text-3xl font-black text-white">{room.round}</p>
          <p className="text-xs text-game-muted mt-1">{t('win.roundsPlayed')}</p>
        </Card>
        <Card className="text-center">
          <p className="text-3xl font-black text-white">{deadCount}</p>
          <p className="text-xs text-game-muted mt-1">{t('win.playersEliminated')}</p>
        </Card>
      </div>

      {/* Player roles reveal */}
      {finalRolesMap && (
        <Card className="mb-6">
          <h3 className="font-semibold text-gray-300 text-sm mb-4">{t('win.roles')}</h3>
          <div className="flex flex-col gap-2">
            {room.players.map(player => {
              const role = finalRolesMap[player.id] ?? null;
              return (
                <div key={player.id} className="flex items-center justify-between py-1">
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${!player.isAlive ? 'line-through text-game-muted' : 'text-gray-200'}`}>
                      {player.name}
                    </span>
                    {!player.isAlive && (
                      <span className="text-xs text-gray-500">({t('player.dead')})</span>
                    )}
                  </div>
                  {role && (
                    <div className={`flex items-center gap-1.5 text-sm font-medium ${roleColors[role]}`}>
                      <span>{roleIcons[role]}</span>
                      <span>{t(`role.${role}` as Parameters<typeof t>[0])}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {/* Play again */}
      {isHost ? (
        <Button
          variant="gold"
          size="lg"
          className="w-full"
          onClick={restartGame}
        >
          {t('win.playAgain')}
        </Button>
      ) : (
        <Card className="text-center py-4">
          <div className="flex items-center justify-center gap-2 text-game-muted text-sm">
            <span className="w-2 h-2 rounded-full bg-game-muted/50 animate-pulse" />
            <span>{t('lobby.waitingForHost')}</span>
          </div>
        </Card>
      )}
    </div>
  );
}
