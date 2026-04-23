import { Server, Socket } from 'socket.io';
import {
  createRoom,
  getRoom,
  getRoomByPlayerId,
  addPlayerToRoom,
  markPlayerDisconnected,
  scheduleRoomCleanup,
  toPublicRoom,
  toPublicPlayer,
} from './gameManager';
import {
  assignRoles,
  checkWinCondition,
  resolveNight,
  resolveVote,
  startNightPhase,
  allNightActionsSubmitted,
  recalculateNightActionsNeeded,
  broadcastPhaseChange,
  broadcastRoomUpdate,
  handleGameOver,
} from './gameLogic';
import { CreateRoomPayload, JoinRoomPayload, NightActionPayload, VotePayload, Room } from './types';

export function registerSocketHandlers(io: Server): void {
  io.on('connection', (socket: Socket) => {

    socket.on('room:create', (payload: CreateRoomPayload) => {
      const name = payload?.playerName?.trim();
      if (!name || name.length < 1 || name.length > 20) {
        socket.emit('room:error', { message: 'Player name must be 1–20 characters.' });
        return;
      }
      const room = createRoom(socket.id, name);
      socket.join(room.code);
      socket.emit('room:created', { roomCode: room.code, room: toPublicRoom(room), myId: socket.id });
    });

    socket.on('room:join', (payload: JoinRoomPayload) => {
      const name = payload?.playerName?.trim();
      const code = payload?.roomCode?.trim().toUpperCase();
      if (!name || name.length < 1 || name.length > 20) {
        socket.emit('room:error', { message: 'Player name must be 1–20 characters.' });
        return;
      }
      if (!code || code.length !== 6) {
        socket.emit('room:error', { message: 'Room code must be 6 characters.' });
        return;
      }
      const room = getRoom(code);
      if (!room) {
        socket.emit('room:error', { message: 'Room not found. Check the code and try again.' });
        return;
      }
      if (room.phase !== 'lobby') {
        socket.emit('room:error', { message: 'This game has already started.' });
        return;
      }
      if (room.players.length >= 12) {
        socket.emit('room:error', { message: 'This room is full (maximum 12 players).' });
        return;
      }
      const nameTaken = room.players.some(
        p => p.name.toLowerCase() === name.toLowerCase()
      );
      if (nameTaken) {
        socket.emit('room:error', { message: 'That name is already taken in this room.' });
        return;
      }
      addPlayerToRoom(room, socket.id, name);
      socket.join(code);
      socket.emit('room:joined', { room: toPublicRoom(room), myId: socket.id });
      socket.to(code).emit('room:updated', { room: toPublicRoom(room) });
    });

    socket.on('room:leave', () => {
      handleLeaveOrDisconnect(socket, io, false);
    });

    socket.on('game:start', () => {
      const room = getRoomByPlayerId(socket.id);
      if (!room) return;
      const player = room.players.find(p => p.id === socket.id);
      if (!player?.isHost) {
        socket.emit('error', { message: 'Only the host can start the game.' });
        return;
      }
      if (room.phase !== 'lobby') {
        socket.emit('error', { message: 'Game is already in progress.' });
        return;
      }
      const connected = room.players.filter(p => p.isConnected);
      if (connected.length < 4) {
        socket.emit('error', { message: 'Need at least 4 players to start.' });
        return;
      }

      assignRoles(room.players);
      room.phase = 'role-reveal';

      const mafiaTeam = room.players
        .filter(p => p.role === 'mafia')
        .map(p => ({ id: p.id, name: p.name }));

      room.players.forEach(p => {
        const pSocket = io.sockets.sockets.get(p.id);
        if (pSocket) {
          pSocket.emit('game:started', {
            room: toPublicRoom(room),
            myRole: p.role,
            mafiaTeam: p.role === 'mafia' ? mafiaTeam : null,
          });
        }
      });
    });

    socket.on('game:roleAcknowledged', () => {
      const room = getRoomByPlayerId(socket.id);
      if (!room || room.phase !== 'role-reveal') return;
      const player = room.players.find(p => p.id === socket.id);
      if (!player) return;

      player.hasAcknowledgedRole = true;

      const connectedPlayers = room.players.filter(p => p.isConnected);
      const allAcked = connectedPlayers.every(p => p.hasAcknowledgedRole);

      if (allAcked) {
        startNightPhase(room);
        broadcastPhaseChange(io, room);
      } else {
        broadcastRoomUpdate(io, room);
      }
    });

    socket.on('night:action', (payload: NightActionPayload) => {
      const room = getRoomByPlayerId(socket.id);
      if (!room || room.phase !== 'night') {
        socket.emit('error', { message: 'Night actions are not open right now.' });
        return;
      }
      const player = room.players.find(p => p.id === socket.id);
      if (!player || !player.isAlive || player.role === 'citizen') {
        socket.emit('error', { message: 'You cannot perform a night action.' });
        return;
      }
      if (player.hasSubmittedNightAction) {
        socket.emit('error', { message: 'You have already submitted your action.' });
        return;
      }
      const target = room.players.find(p => p.id === payload?.targetId && p.isAlive);
      if (!target) {
        socket.emit('error', { message: 'Invalid target.' });
        return;
      }

      if (player.role === 'mafia') {
        if (target.role === 'mafia') {
          socket.emit('error', { message: 'You cannot target another Mafia member.' });
          return;
        }
        room.nightActions.mafiaTarget = target.id;
      } else if (player.role === 'doctor') {
        room.nightActions.doctorTarget = target.id;
      } else if (player.role === 'inspector') {
        room.nightActions.inspectorTarget = target.id;
        const isMafia = target.role === 'mafia';
        if (!room.inspectorResults[socket.id]) room.inspectorResults[socket.id] = [];
        room.inspectorResults[socket.id].push({
          targetId: target.id,
          targetName: target.name,
          isMafia,
          round: room.round,
        });
        socket.emit('inspector:result', {
          targetName: target.name,
          isMafia,
          round: room.round,
        });
      }

      player.hasSubmittedNightAction = true;
      room.nightActions.actionsSubmitted += 1;
      socket.emit('night:actionAck', { submitted: true });
      broadcastRoomUpdate(io, room);

      if (allNightActionsSubmitted(room)) {
        resolveNightAndAdvance(io, room);
      }
    });

    socket.on('day:vote', (payload: VotePayload) => {
      const room = getRoomByPlayerId(socket.id);
      if (!room || room.phase !== 'voting') {
        socket.emit('error', { message: 'Voting is not open right now.' });
        return;
      }
      const voter = room.players.find(p => p.id === socket.id);
      if (!voter || !voter.isAlive) {
        socket.emit('error', { message: 'You cannot vote.' });
        return;
      }
      if (room.votes.votes[socket.id]) {
        socket.emit('error', { message: 'You have already cast your vote.' });
        return;
      }
      const target = room.players.find(
        p => p.id === payload?.targetId && p.isAlive && p.id !== socket.id
      );
      if (!target) {
        socket.emit('error', { message: 'Invalid vote target.' });
        return;
      }

      room.votes.votes[socket.id] = target.id;
      io.to(room.code).emit('vote:updated', { votes: room.votes.votes });

      // Auto-finalize when all alive players have voted
      const alivePlayers = room.players.filter(p => p.isAlive);
      if (Object.keys(room.votes.votes).length >= alivePlayers.length) {
        finalizeVoting(io, room);
      }
    });

    // Host advances phase manually
    socket.on('game:advance', () => {
      const room = getRoomByPlayerId(socket.id);
      if (!room) return;
      const player = room.players.find(p => p.id === socket.id);
      if (!player?.isHost) {
        socket.emit('error', { message: 'Only the host can advance the phase.' });
        return;
      }
      if (room.phase === 'day-discussion') {
        room.phase = 'voting';
        broadcastPhaseChange(io, room);
      } else if (room.phase === 'voting') {
        finalizeVoting(io, room);
      } else if (room.phase === 'elimination-result') {
        startNightPhase(room);
        broadcastPhaseChange(io, room);
      }
    });

    socket.on('game:restart', () => {
      const room = getRoomByPlayerId(socket.id);
      if (!room) return;
      const player = room.players.find(p => p.id === socket.id);
      if (!player?.isHost) {
        socket.emit('error', { message: 'Only the host can restart the game.' });
        return;
      }
      if (room.phase !== 'win') return;

      // Cancel pending cleanup
      if (room.cleanupTimer) {
        clearTimeout(room.cleanupTimer);
        room.cleanupTimer = undefined;
      }

      room.phase = 'lobby';
      room.round = 0;
      room.winner = null;
      room.lastEliminated = null;
      room.lastNightSaved = false;
      room.nightActions = {
        mafiaTarget: null, doctorTarget: null, inspectorTarget: null,
        actionsNeeded: 0, actionsSubmitted: 0,
      };
      room.votes = { votes: {}, result: null };
      room.inspectorResults = {};
      room.players.forEach(p => {
        p.role = null;
        p.isAlive = true;
        p.hasAcknowledgedRole = false;
        p.hasSubmittedNightAction = false;
      });

      broadcastPhaseChange(io, room);
    });

    socket.on('disconnect', () => {
      handleLeaveOrDisconnect(socket, io, true);
    });
  });
}

function handleLeaveOrDisconnect(socket: Socket, io: Server, isDisconnect: boolean): void {
  const room = getRoomByPlayerId(socket.id);
  if (!room) return;

  const player = room.players.find(p => p.id === socket.id);
  if (!player) return;

  socket.leave(room.code);

  const disconnected = markPlayerDisconnected(room, socket.id);

  if (!disconnected) {
    // Lobby: player was removed
    if (room.players.length === 0) return;
    io.to(room.code).emit('room:updated', { room: toPublicRoom(room) });
    return;
  }

  // In-game disconnect
  if (isDisconnect) {
    io.to(room.code).emit('player:disconnected', { playerName: player.name });
  }
  broadcastRoomUpdate(io, room);

  // If everyone disconnected, schedule cleanup
  if (room.players.every(p => !p.isConnected)) {
    scheduleRoomCleanup(room);
    return;
  }

  // If host disconnected in-game, transfer host
  if (player.isHost) {
    const newHost = room.players.find(p => p.isConnected && p.isAlive);
    if (newHost) {
      player.isHost = false;
      newHost.isHost = true;
      broadcastRoomUpdate(io, room);
    }
  }

  // Night: recalc if disconnected player hadn't acted
  if (room.phase === 'night' && !player.hasSubmittedNightAction && player.role !== 'citizen') {
    recalculateNightActionsNeeded(room);
    if (allNightActionsSubmitted(room)) {
      resolveNightAndAdvance(io, room);
    }
  }
}

function resolveNightAndAdvance(io: Server, room: Room): void {
  const { killed, saved } = resolveNight(room);

  const winner = checkWinCondition(room);
  if (winner) {
    handleGameOver(io, room, winner);
    return;
  }

  room.phase = 'day-discussion';
  const savedName = saved && room.nightActions.mafiaTarget
    ? room.players.find(p => p.id === room.nightActions.mafiaTarget)?.name
    : undefined;

  io.to(room.code).emit('night:resolved', {
    room: toPublicRoom(room),
    killedName: killed?.name ?? null,
    savedName: savedName ?? null,
  });
}

function finalizeVoting(io: Server, room: Room): void {
  const eliminated = resolveVote(room);

  const winner = checkWinCondition(room);
  if (winner) {
    handleGameOver(io, room, winner);
    return;
  }

  room.phase = 'elimination-result';
  io.to(room.code).emit('elimination:result', {
    room: toPublicRoom(room),
    eliminated: eliminated ? toPublicPlayer(eliminated) : null,
  });
}
