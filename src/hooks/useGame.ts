'use client';

import { useGameContext } from '@/contexts/GameContext';
import { PublicPlayer } from '@/types';

export function useGame() {
  const ctx = useGameContext();
  const { room, myId, myRole } = ctx;

  const me: PublicPlayer | null = room?.players.find(p => p.id === myId) ?? null;
  const isHost = me?.isHost ?? false;
  const isAlive = me?.isAlive ?? false;
  const isEliminated = !!me && !me.isAlive;
  const isConnected = me?.isConnected ?? false;

  const alivePlayers = room?.players.filter(p => p.isAlive) ?? [];
  const deadPlayers = room?.players.filter(p => !p.isAlive) ?? [];

  const hasVoted = !!(room?.votes.votes[myId ?? '']);

  const myVoteTargetId = myId ? room?.votes.votes[myId] ?? null : null;
  const myVoteTarget = myVoteTargetId
    ? room?.players.find(p => p.id === myVoteTargetId) ?? null
    : null;

  const alivePlayersExceptMe = alivePlayers.filter(p => p.id !== myId);

  const submittedActions = alivePlayers.filter(p => p.hasSubmittedNightAction).length;
  const totalNightActors = room
    ? room.players.filter(p => p.isAlive && p.hasSubmittedNightAction === false).length
    : 0;

  return {
    ...ctx,
    me,
    isHost,
    isAlive,
    isEliminated,
    isConnected,
    alivePlayers,
    deadPlayers,
    alivePlayersExceptMe,
    hasVoted,
    myVoteTarget,
    submittedActions,
    phase: room?.phase ?? null,
    round: room?.round ?? 0,
  };
}
