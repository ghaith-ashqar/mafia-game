'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PlayerCard } from './PlayerCard';

export function DayPhase() {
  const { t } = useLanguage();
  const {
    room,
    myId,
    isHost,
    alivePlayers,
    deadPlayers,
    isAlive,
    advancePhase,
    inspectorLog,
    myRole,
  } = useGame();

  if (!room) return null;

  const { lastEliminated, lastNightSaved, round } = room;

  const getNightResultMessage = () => {
    if (lastNightSaved) return t('day.savedLast');
    if (lastEliminated) return `${lastEliminated.name} ${t('day.eliminatedLast')}`;
    return t('day.noKillLast');
  };

  const nightResultType = lastEliminated && !lastNightSaved
    ? 'killed'
    : lastNightSaved
    ? 'saved'
    : 'none';

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      {/* Day header */}
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">☀️</div>
        <h1 className="text-3xl font-black text-white mb-1">
          {t('day.title')}
        </h1>
        <p className="text-game-muted text-sm">
          {t('day.round')} {round}
        </p>
      </div>

      {/* Night result banner */}
      <Card
        className={`mb-6 text-center ${
          nightResultType === 'killed'
            ? 'border-red-800/50 bg-red-950/20'
            : nightResultType === 'saved'
            ? 'border-green-800/50 bg-green-950/20'
            : 'border-game-border'
        }`}
      >
        <p className={`font-medium ${
          nightResultType === 'killed'
            ? 'text-red-300'
            : nightResultType === 'saved'
            ? 'text-green-300'
            : 'text-gray-400'
        }`}>
          {nightResultType === 'killed' && '💀 '}
          {nightResultType === 'saved' && '💊 '}
          {nightResultType === 'none' && '🌅 '}
          {getNightResultMessage()}
        </p>
      </Card>

      {/* Inspector log for the inspector */}
      {myRole === 'inspector' && inspectorLog.length > 0 && (
        <Card className="mb-4 border-yellow-800/30 bg-yellow-950/10">
          <h3 className="text-yellow-400 font-semibold text-sm mb-3">
            🔍 {t('inspector.yourLog')}
          </h3>
          <div className="flex flex-col gap-2">
            {inspectorLog.map((entry, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-gray-300">{entry.targetName}</span>
                  <span className="text-game-muted text-xs ms-2">
                    ({t('inspector.round')} {entry.round})
                  </span>
                </div>
                <span className={entry.isMafia ? 'text-red-400 font-semibold' : 'text-green-400'}>
                  {entry.isMafia ? `🔴 ${t('inspector.isMafia')}` : `🟢 ${t('inspector.notMafia')}`}
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Alive players */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-300 text-sm">{t('day.alivePlayers')}</h2>
          <span className="text-xs text-game-muted">{alivePlayers.length}</span>
        </div>
        <div className="flex flex-col gap-2">
          {alivePlayers.map(player => (
            <PlayerCard
              key={player.id}
              player={player}
              isMe={player.id === myId}
              compact
            />
          ))}
        </div>
      </div>

      {/* Dead players */}
      {deadPlayers.length > 0 && (
        <div className="mb-6">
          <h2 className="font-semibold text-game-muted text-sm mb-3">{t('day.deadPlayers')}</h2>
          <div className="flex flex-col gap-2">
            {deadPlayers.map(player => (
              <PlayerCard
                key={player.id}
                player={player}
                isMe={player.id === myId}
                compact
              />
            ))}
          </div>
        </div>
      )}

      {/* Discussion helper */}
      <Card className="mb-6 text-center bg-game-surface/50">
        <p className="text-game-muted text-sm">{t('day.discuss')}</p>
      </Card>

      {/* Host advances to voting */}
      {isHost && (
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={advancePhase}
        >
          {t('day.advanceToVoting')}
        </Button>
      )}
    </div>
  );
}
