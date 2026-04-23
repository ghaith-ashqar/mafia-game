'use client';

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useGame } from '@/hooks/useGame';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PlayerCard } from './PlayerCard';

export function Lobby() {
  const { t } = useLanguage();
  const { room, myId, isHost, startGame } = useGame();
  const [copied, setCopied] = useState(false);

  if (!room) return null;

  const canStart = room.players.filter(p => p.isConnected).length >= 4;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(room.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: select text
    }
  };

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      {/* Room code */}
      <Card className="mb-6 text-center" glow="gold">
        <p className="text-game-muted text-sm mb-2">{t('lobby.shareCode')}</p>
        <div className="flex items-center justify-center gap-3 mb-3">
          <span className="font-mono text-4xl font-black tracking-[0.25em] text-game-gold animate-glow-gold">
            {room.code}
          </span>
          <button
            onClick={copyCode}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-game-gold/10 border border-game-gold/30 text-game-gold hover:bg-game-gold/20 transition-all text-sm font-medium"
          >
            {copied ? '✓' : '⎘'} {copied ? t('lobby.copied') : t('lobby.copyCode')}
          </button>
        </div>
        <p className="text-xs text-game-muted">{t('lobby.roomCode')}</p>
      </Card>

      {/* Players */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-semibold text-gray-300">
            {t('lobby.players')}
          </h2>
          <span className="text-sm text-game-muted">
            {room.players.length} / 12
          </span>
        </div>
        <div className="flex flex-col gap-2">
          {room.players.map(player => (
            <PlayerCard
              key={player.id}
              player={player}
              isMe={player.id === myId}
            />
          ))}
        </div>
      </div>

      {/* Action area */}
      <div className="sticky bottom-6">
        {isHost ? (
          <div className="flex flex-col gap-2">
            <Button
              variant="gold"
              size="lg"
              className="w-full text-base"
              onClick={startGame}
              disabled={!canStart}
            >
              {t('lobby.startGame')}
            </Button>
            {!canStart && (
              <p className="text-center text-sm text-game-muted">
                {t('lobby.needMorePlayers')}
              </p>
            )}
          </div>
        ) : (
          <Card className="text-center py-4">
            <div className="flex items-center justify-center gap-2 text-game-muted">
              <span className="inline-block w-2 h-2 rounded-full bg-game-gold animate-pulse" />
              <span className="text-sm">{t('lobby.waitingForHost')}</span>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
