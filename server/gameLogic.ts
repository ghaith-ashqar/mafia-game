import { Server } from 'socket.io';
import { Room, Player, Role, Winner } from './types';
import { toPublicRoom, scheduleRoomCleanup } from './gameManager';

export function assignRoles(players: Player[]): void {
  const count = players.length;
  const mafiaCount = Math.floor(count / 3);

  const roles: Role[] = [
    ...Array<Role>(mafiaCount).fill('mafia'),
    'doctor',
    'inspector',
    ...Array<Role>(count - mafiaCount - 2).fill('citizen'),
  ];

  // Fisher-Yates shuffle roles
  for (let i = roles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [roles[i], roles[j]] = [roles[j], roles[i]];
  }

  // Shuffle player order for role assignment
  const indices = players.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  indices.forEach((playerIndex, roleIndex) => {
    const p = players[playerIndex];
    p.role = roles[roleIndex];
    p.isAlive = true;
    p.hasAcknowledgedRole = false;
    p.hasSubmittedNightAction = false;
  });
}

export function checkWinCondition(room: Room): Winner {
  const alive = room.players.filter(p => p.isAlive);
  const aliveMafia = alive.filter(p => p.role === 'mafia').length;
  const aliveNonMafia = alive.filter(p => p.role !== 'mafia').length;

  if (aliveMafia === 0) return 'town';
  if (aliveMafia >= aliveNonMafia) return 'mafia';
  return null;
}

export function resolveNight(room: Room): { killed: Player | null; saved: boolean } {
  const { mafiaTarget, doctorTarget } = room.nightActions;

  let killed: Player | null = null;
  let saved = false;

  if (mafiaTarget) {
    if (mafiaTarget === doctorTarget) {
      saved = true;
    } else {
      const target = room.players.find(p => p.id === mafiaTarget && p.isAlive);
      if (target) {
        target.isAlive = false;
        killed = target;
      }
    }
  }

  room.lastNightSaved = saved;
  room.lastEliminated = killed;
  return { killed, saved };
}

export function resolveVote(room: Room): Player | null {
  const { votes } = room.votes;
  const tally = new Map<string, number>();

  for (const targetId of Object.values(votes)) {
    tally.set(targetId, (tally.get(targetId) ?? 0) + 1);
  }

  if (tally.size === 0) return null;

  const maxVotes = Math.max(...tally.values());
  const topCandidates = [...tally.entries()].filter(([, n]) => n === maxVotes);

  // Tie → no elimination
  if (topCandidates.length > 1) {
    room.lastEliminated = null;
    room.votes.result = null;
    return null;
  }

  const [eliminatedId] = topCandidates[0];
  const eliminated = room.players.find(p => p.id === eliminatedId && p.isAlive);
  if (!eliminated) return null;

  eliminated.isAlive = false;
  room.lastEliminated = eliminated;
  room.votes.result = eliminatedId;
  return eliminated;
}

export function startNightPhase(room: Room): void {
  room.phase = 'night';
  room.round += 1;
  room.votes = { votes: {}, result: null };
  room.nightActions = {
    mafiaTarget: null,
    doctorTarget: null,
    inspectorTarget: null,
    actionsNeeded: countNightActors(room),
    actionsSubmitted: 0,
  };
  room.players.forEach(p => {
    p.hasSubmittedNightAction = false;
  });
}

function countNightActors(room: Room): number {
  return room.players.filter(p => p.isAlive && p.isConnected && p.role !== 'citizen').length;
}

export function recalculateNightActionsNeeded(room: Room): void {
  const needed = countNightActors(room);
  // Only decrease actionsNeeded; never increase mid-night
  if (needed < room.nightActions.actionsNeeded) {
    room.nightActions.actionsNeeded = needed;
  }
}

export function allNightActionsSubmitted(room: Room): boolean {
  return room.nightActions.actionsSubmitted >= room.nightActions.actionsNeeded;
}

export function broadcastPhaseChange(io: Server, room: Room): void {
  io.to(room.code).emit('phase:changed', { room: toPublicRoom(room) });
}

export function broadcastRoomUpdate(io: Server, room: Room): void {
  io.to(room.code).emit('room:updated', { room: toPublicRoom(room) });
}

export function handleGameOver(io: Server, room: Room, winner: Winner): void {
  room.winner = winner;
  room.phase = 'win';
  // Reveal all roles to everyone on game over
  const rolesMap: Record<string, Role | null> = {};
  room.players.forEach(p => {
    rolesMap[p.id] = p.role;
  });
  scheduleRoomCleanup(room);
  io.to(room.code).emit('game:over', {
    room: toPublicRoom(room),
    winner,
    rolesMap,
  });
}
