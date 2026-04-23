'use client';

import { PublicPlayer, Role } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';

interface PlayerCardProps {
  player: PublicPlayer;
  isMe?: boolean;
  isSelectable?: boolean;
  isSelected?: boolean;
  revealedRole?: Role | null;
  voteCount?: number;
  hasVotedFor?: boolean;
  onSelect?: (playerId: string) => void;
  compact?: boolean;
}

const roleColors: Record<Role, string> = {
  citizen: 'text-blue-400',
  mafia: 'text-red-400',
  doctor: 'text-green-400',
  inspector: 'text-yellow-400',
};

const roleIcons: Record<Role, string> = {
  citizen: '👤',
  mafia: '🔪',
  doctor: '💊',
  inspector: '🔍',
};

export function PlayerCard({
  player,
  isMe = false,
  isSelectable = false,
  isSelected = false,
  revealedRole,
  voteCount,
  hasVotedFor = false,
  onSelect,
  compact = false,
}: PlayerCardProps) {
  const { t } = useLanguage();

  const handleClick = () => {
    if (isSelectable && player.isAlive && onSelect) {
      onSelect(player.id);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        'relative rounded-xl border transition-all duration-200',
        compact ? 'px-3 py-2.5' : 'px-4 py-3',
        player.isAlive ? 'bg-game-card' : 'bg-game-surface opacity-60',
        isSelected
          ? 'border-game-red shadow-[0_0_20px_rgba(220,38,38,0.4)] scale-[1.02]'
          : hasVotedFor
          ? 'border-game-gold/60 shadow-[0_0_12px_rgba(212,175,55,0.2)]'
          : 'border-game-border',
        isSelectable && player.isAlive
          ? 'cursor-pointer hover:border-game-red/50 hover:shadow-[0_0_12px_rgba(220,38,38,0.2)] active:scale-[0.98]'
          : '',
        !player.isAlive && 'grayscale'
      )}
    >
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div
          className={cn(
            'flex-shrink-0 flex items-center justify-center rounded-full font-bold text-sm',
            compact ? 'w-8 h-8 text-xs' : 'w-10 h-10',
            player.isAlive
              ? 'bg-game-slate text-white'
              : 'bg-game-surface text-game-muted'
          )}
        >
          {revealedRole ? roleIcons[revealedRole] : player.name[0].toUpperCase()}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className={cn('font-medium truncate', compact ? 'text-sm' : 'text-base', !player.isAlive && 'line-through text-game-muted')}>
              {player.name}
            </span>
            {isMe && (
              <span className="px-1.5 py-0.5 rounded text-xs font-semibold bg-game-gold/20 text-game-gold border border-game-gold/30">
                {t('lobby.youBadge')}
              </span>
            )}
            {player.isHost && (
              <span className="px-1.5 py-0.5 rounded text-xs font-semibold bg-game-red/20 text-game-red-light border border-game-red/30">
                {t('lobby.hostBadge')}
              </span>
            )}
            {!player.isConnected && (
              <span className="px-1.5 py-0.5 rounded text-xs text-gray-500 bg-gray-800 border border-gray-700">
                {t('lobby.disconnectedBadge')}
              </span>
            )}
            {!player.isAlive && (
              <span className="px-1.5 py-0.5 rounded text-xs text-gray-500">
                {t('player.dead')}
              </span>
            )}
          </div>
          {revealedRole && (
            <p className={cn('text-xs font-medium mt-0.5', roleColors[revealedRole])}>
              {roleIcons[revealedRole]} {t(`role.${revealedRole}` as Parameters<typeof t>[0])}
            </p>
          )}
        </div>

        {/* Vote count */}
        {voteCount !== undefined && voteCount > 0 && (
          <div className="flex-shrink-0 flex items-center justify-center w-7 h-7 rounded-full bg-game-red/20 border border-game-red/40 text-game-red-light text-sm font-bold">
            {voteCount}
          </div>
        )}

        {/* Night action submitted indicator */}
        {player.hasSubmittedNightAction && player.isAlive && (
          <div className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_6px_rgba(34,197,94,0.7)]" />
        )}
      </div>
    </div>
  );
}
