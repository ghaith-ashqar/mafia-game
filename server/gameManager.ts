import { Room, Player, PublicRoom, PublicPlayer } from './types';

const rooms = new Map<string, Room>();

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code: string;
  do {
    code = Array.from({ length: 6 }, () =>
      chars[Math.floor(Math.random() * chars.length)]
    ).join('');
  } while (rooms.has(code));
  return code;
}

export function createRoom(hostId: string, hostName: string): Room {
  const code = generateRoomCode();
  const host: Player = {
    id: hostId,
    name: hostName,
    role: null,
    isAlive: true,
    isConnected: true,
    isHost: true,
    hasAcknowledgedRole: false,
    hasSubmittedNightAction: false,
  };
  const room: Room = {
    code,
    players: [host],
    phase: 'lobby',
    round: 0,
    nightActions: {
      mafiaTarget: null,
      doctorTarget: null,
      inspectorTarget: null,
      actionsNeeded: 0,
      actionsSubmitted: 0,
    },
    votes: { votes: {}, result: null },
    lastEliminated: null,
    lastNightSaved: false,
    winner: null,
    inspectorResults: {},
    createdAt: Date.now(),
  };
  rooms.set(code, room);
  return room;
}

export function getRoom(code: string): Room | undefined {
  return rooms.get(code);
}

export function getRoomByPlayerId(playerId: string): Room | undefined {
  for (const room of rooms.values()) {
    if (room.players.some(p => p.id === playerId)) return room;
  }
  return undefined;
}

export function addPlayerToRoom(
  room: Room,
  playerId: string,
  playerName: string
): Player {
  const player: Player = {
    id: playerId,
    name: playerName,
    role: null,
    isAlive: true,
    isConnected: true,
    isHost: false,
    hasAcknowledgedRole: false,
    hasSubmittedNightAction: false,
  };
  room.players.push(player);
  return player;
}

export function transferHostIfNeeded(room: Room, departingId: string): void {
  const isHost = room.players.find(p => p.id === departingId)?.isHost;
  if (!isHost) return;
  const newHost = room.players.find(p => p.id !== departingId && p.isConnected);
  if (newHost) newHost.isHost = true;
}

export function removePlayerFromRoom(room: Room, playerId: string): void {
  transferHostIfNeeded(room, playerId);
  room.players = room.players.filter(p => p.id !== playerId);
}

export function markPlayerDisconnected(room: Room, playerId: string): Player | undefined {
  const player = room.players.find(p => p.id === playerId);
  if (!player) return undefined;

  if (room.phase === 'lobby') {
    removePlayerFromRoom(room, playerId);
    return undefined;
  }

  player.isConnected = false;
  return player;
}

export function scheduleRoomCleanup(room: Room): void {
  if (room.cleanupTimer) clearTimeout(room.cleanupTimer);
  room.cleanupTimer = setTimeout(() => {
    rooms.delete(room.code);
  }, 10 * 60 * 1000);
}

export function deleteRoom(code: string): void {
  const room = rooms.get(code);
  if (room?.cleanupTimer) clearTimeout(room.cleanupTimer);
  rooms.delete(code);
}

export function toPublicPlayer(player: Player): PublicPlayer {
  return {
    id: player.id,
    name: player.name,
    isAlive: player.isAlive,
    isConnected: player.isConnected,
    isHost: player.isHost,
    hasSubmittedNightAction: player.hasSubmittedNightAction,
  };
}

export function toPublicRoom(room: Room): PublicRoom {
  const alive = room.players.filter(p => p.isAlive);
  const aliveMafia = alive.filter(p => p.role === 'mafia');

  return {
    code: room.code,
    players: room.players.map(toPublicPlayer),
    phase: room.phase,
    round: room.round,
    votes: room.votes,
    lastEliminated: room.lastEliminated ? toPublicPlayer(room.lastEliminated) : null,
    lastNightSaved: room.lastNightSaved,
    winner: room.winner,
    aliveCount: alive.length,
    // Reveal mafia count only after game ends
    aliveMafiaCount: room.winner !== null ? aliveMafia.length : 0,
  };
}
