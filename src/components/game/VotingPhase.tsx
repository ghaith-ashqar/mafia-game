'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PlayerCard } from './PlayerCard';

export function VotingPhase() {
  const { t } = useLanguage();
  const {
    room,
    myId,
    isHost,
    isAlive,
    alivePlayers,
    hasVoted,
    myVoteTarget,
    castVote,
    advancePhase,
  } = useGame();

  if (!room) return null;

  const { votes } = room.votes;

  const getVoteCount = (playerId: string): number =>
    Object.values(votes).filter(v => v === playerId).length;

  const getVoterName = (voterId: string): string =>
    room.players.find(p => p.id === voterId)?.name ?? voterId;

  const totalVotes = Object.keys(votes).length;
  const totalAlive = alivePlayers.length;

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      {/* Voting header */}
      <div className="text-center mb-6">
        <div className="text-5xl mb-3">⚖️</div>
        <h1 className="text-3xl font-black text-white mb-1">{t('voting.title')}</h1>
        <p className="text-game-muted text-sm">
          {t('voting.instruction')}
        </p>
      </div>

      {/* Vote progress */}
      <Card className="mb-5 bg-game-surface/50">
        <div className="flex items-center justify-between text-sm">
          <span className="text-game-muted">{t('voting.waiting')}</span>
          <span className="font-bold text-white">{totalVotes} / {totalAlive}</span>
        </div>
        <div className="mt-2 h-1.5 rounded-full bg-game-border overflow-hidden">
          <div
            className="h-full bg-game-red transition-all duration-500"
            style={{ width: `${totalAlive > 0 ? (totalVotes / totalAlive) * 100 : 0}%` }}
          />
        </div>
      </Card>

      {/* My vote status */}
      {hasVoted && myVoteTarget && (
        <Card className="mb-4 text-center border-game-red/30 bg-game-red/5">
          <p className="text-sm text-gray-300">
            {t('voting.yourVote')}: <span className="font-semibold text-white">{myVoteTarget.name}</span>
          </p>
        </Card>
      )}

      {/* Player vote list */}
      <div className="flex flex-col gap-2 mb-6">
        {alivePlayers.map(player => {
          const voteCount = getVoteCount(player.id);
          const hasVotedForThis = myVoteTarget?.id === player.id;
          const voterNames = Object.entries(votes)
            .filter(([, targetId]) => targetId === player.id)
            .map(([voterId]) => getVoterName(voterId));

          return (
            <div key={player.id}>
              <PlayerCard
                player={player}
                isMe={player.id === myId}
                isSelectable={isAlive && !hasVoted && player.id !== myId}
                isSelected={false}
                hasVotedFor={hasVotedForThis}
                voteCount={voteCount}
                onSelect={isAlive && !hasVoted ? castVote : undefined}
              />
              {voterNames.length > 0 && (
                <div className="mt-1 ms-3 flex flex-wrap gap-1">
                  {voterNames.map(name => (
                    <span key={name} className="text-xs text-game-muted bg-game-surface px-1.5 py-0.5 rounded">
                      {name}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Status for dead player */}
      {!isAlive && (
        <Card className="text-center mb-4 py-3">
          <p className="text-sm text-game-muted">{t('night.spectating')}</p>
        </Card>
      )}

      {/* Host finalize */}
      {isHost && (
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={advancePhase}
        >
          {t('voting.finalizeVote')}
        </Button>
      )}
    </div>
  );
}
