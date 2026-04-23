'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { useRouter } from 'next/navigation';
import { getSocket } from '@/lib/socket';
import {
  PublicRoom,
  PublicPlayer,
  Role,
  InspectorEntry,
  MafiaTeamMember,
} from '@/types';
import type { Socket } from 'socket.io-client';

type ConnectionState = 'idle' | 'connecting' | 'in-room' | 'error';

interface GameContextValue {
  room: PublicRoom | null;
  myId: string | null;
  myRole: Role | null;
  mafiaTeam: MafiaTeamMember[] | null;
  inspectorLog: InspectorEntry[];
  connectionState: ConnectionState;
  error: string | null;
  showEliminatedOverlay: boolean;
  finalRolesMap: Record<string, Role> | null;

  createRoom: (playerName: string) => void;
  joinRoom: (roomCode: string, playerName: string) => void;
  leaveRoom: () => void;
  startGame: () => void;
  acknowledgeRole: () => void;
  submitNightAction: (targetId: string) => void;
  castVote: (targetId: string) => void;
  advancePhase: () => void;
  restartGame: () => void;
  dismissEliminatedOverlay: () => void;
  clearError: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const socketRef = useRef<Socket | null>(null);

  const [room, setRoom] = useState<PublicRoom | null>(null);
  const [myId, setMyId] = useState<string | null>(null);
  const [myRole, setMyRole] = useState<Role | null>(null);
  const [mafiaTeam, setMafiaTeam] = useState<MafiaTeamMember[] | null>(null);
  const [inspectorLog, setInspectorLog] = useState<InspectorEntry[]>([]);
  const [connectionState, setConnectionState] = useState<ConnectionState>('idle');
  const [error, setError] = useState<string | null>(null);
  const [showEliminatedOverlay, setShowEliminatedOverlay] = useState(false);
  const [finalRolesMap, setFinalRolesMap] = useState<Record<string, Role> | null>(null);
  const prevAliveRef = useRef<boolean>(true);

  useEffect(() => {
    const socket = getSocket();
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnectionState(prev => (prev === 'connecting' ? 'connecting' : prev));
    });

    socket.on('disconnect', () => {
      setError('Connection lost. Please refresh and rejoin.');
    });

    socket.on('room:created', (data: { roomCode: string; room: PublicRoom; myId: string }) => {
      setRoom(data.room);
      setMyId(data.myId);
      setConnectionState('in-room');
      setError(null);
      router.push(`/room/${data.roomCode}`);
    });

    socket.on('room:joined', (data: { room: PublicRoom; myId: string }) => {
      setRoom(data.room);
      setMyId(data.myId);
      setConnectionState('in-room');
      setError(null);
      router.push(`/room/${data.room.code}`);
    });

    socket.on('room:updated', (data: { room: PublicRoom }) => {
      setRoom(data.room);
    });

    socket.on('room:error', (data: { message: string }) => {
      setError(data.message);
      setConnectionState('error');
    });

    socket.on('game:started', (data: {
      room: PublicRoom;
      myRole: Role;
      mafiaTeam: MafiaTeamMember[] | null;
    }) => {
      setRoom(data.room);
      setMyRole(data.myRole);
      setMafiaTeam(data.mafiaTeam);
      setInspectorLog([]);
      setFinalRolesMap(null);
    });

    socket.on('phase:changed', (data: { room: PublicRoom }) => {
      setRoom(data.room);
    });

    socket.on('night:resolved', (data: { room: PublicRoom }) => {
      setRoom(data.room);
    });

    socket.on('vote:updated', (data: { votes: Record<string, string> }) => {
      setRoom(prev => {
        if (!prev) return prev;
        return { ...prev, votes: { ...prev.votes, votes: data.votes } };
      });
    });

    socket.on('elimination:result', (data: { room: PublicRoom }) => {
      setRoom(data.room);
    });

    socket.on('game:over', (data: {
      room: PublicRoom;
      winner: 'town' | 'mafia';
      rolesMap: Record<string, Role>;
    }) => {
      setRoom(data.room);
      setFinalRolesMap(data.rolesMap);
    });

    socket.on('inspector:result', (data: { targetName: string; isMafia: boolean; round: number }) => {
      setInspectorLog(prev => [...prev, data]);
    });

    socket.on('player:disconnected', () => {
      // Room update follows this event
    });

    socket.on('error', (data: { message: string }) => {
      setError(data.message);
    });

    socket.connect();

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('room:created');
      socket.off('room:joined');
      socket.off('room:updated');
      socket.off('room:error');
      socket.off('game:started');
      socket.off('phase:changed');
      socket.off('night:resolved');
      socket.off('vote:updated');
      socket.off('elimination:result');
      socket.off('game:over');
      socket.off('inspector:result');
      socket.off('player:disconnected');
      socket.off('error');
    };
  }, [router]);

  // Detect personal elimination to show overlay
  useEffect(() => {
    if (!room || !myId) return;
    const me = room.players.find((p: PublicPlayer) => p.id === myId);
    if (!me) return;
    const wasAlive = prevAliveRef.current;
    const isNowAlive = me.isAlive;
    if (wasAlive && !isNowAlive && room.phase !== 'lobby' && room.phase !== 'win') {
      setShowEliminatedOverlay(true);
    }
    prevAliveRef.current = isNowAlive;
  }, [room, myId]);

  const emit = useCallback((event: string, payload?: unknown) => {
    socketRef.current?.emit(event, payload);
  }, []);

  const createRoom = useCallback((playerName: string) => {
    setConnectionState('connecting');
    setError(null);
    emit('room:create', { playerName });
  }, [emit]);

  const joinRoom = useCallback((roomCode: string, playerName: string) => {
    setConnectionState('connecting');
    setError(null);
    emit('room:join', { roomCode, playerName });
  }, [emit]);

  const leaveRoom = useCallback(() => {
    emit('room:leave');
    setRoom(null);
    setMyId(null);
    setMyRole(null);
    setMafiaTeam(null);
    setInspectorLog([]);
    setConnectionState('idle');
    setFinalRolesMap(null);
    prevAliveRef.current = true;
    router.push('/');
  }, [emit, router]);

  const startGame = useCallback(() => emit('game:start'), [emit]);
  const acknowledgeRole = useCallback(() => emit('game:roleAcknowledged'), [emit]);
  const submitNightAction = useCallback((targetId: string) => emit('night:action', { targetId }), [emit]);
  const castVote = useCallback((targetId: string) => emit('day:vote', { targetId }), [emit]);
  const advancePhase = useCallback(() => emit('game:advance'), [emit]);

  const restartGame = useCallback(() => {
    setMyRole(null);
    setMafiaTeam(null);
    setInspectorLog([]);
    setFinalRolesMap(null);
    setShowEliminatedOverlay(false);
    prevAliveRef.current = true;
    emit('game:restart');
  }, [emit]);

  const dismissEliminatedOverlay = useCallback(() => {
    setShowEliminatedOverlay(false);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return (
    <GameContext.Provider
      value={{
        room,
        myId,
        myRole,
        mafiaTeam,
        inspectorLog,
        connectionState,
        error,
        showEliminatedOverlay,
        finalRolesMap,
        createRoom,
        joinRoom,
        leaveRoom,
        startGame,
        acknowledgeRole,
        submitNightAction,
        castVote,
        advancePhase,
        restartGame,
        dismissEliminatedOverlay,
        clearError,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGameContext must be used within GameProvider');
  return ctx;
}
