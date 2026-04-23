export type Role = 'citizen' | 'mafia' | 'doctor' | 'inspector';

export type GamePhase =
  | 'lobby'
  | 'role-reveal'
  | 'night'
  | 'day-discussion'
  | 'voting'
  | 'elimination-result'
  | 'win';

export type Winner = 'town' | 'mafia' | null;

export interface Player {
  id: string;
  name: string;
  role: Role | null;
  isAlive: boolean;
  isConnected: boolean;
  isHost: boolean;
  hasAcknowledgedRole: boolean;
  hasSubmittedNightAction: boolean;
}

export interface NightActionState {
  mafiaTarget: string | null;
  doctorTarget: string | null;
  inspectorTarget: string | null;
  actionsNeeded: number;
  actionsSubmitted: number;
}

export interface VoteState {
  votes: Record<string, string>;
  result: string | null;
}

export interface InspectorEntry {
  targetId: string;
  targetName: string;
  isMafia: boolean;
  round: number;
}

export interface Room {
  code: string;
  players: Player[];
  phase: GamePhase;
  round: number;
  nightActions: NightActionState;
  votes: VoteState;
  lastEliminated: Player | null;
  lastNightSaved: boolean;
  winner: Winner;
  inspectorResults: Record<string, InspectorEntry[]>;
  createdAt: number;
  cleanupTimer?: ReturnType<typeof setTimeout>;
}

// Sanitized room — no role information leaked to clients
export interface PublicPlayer {
  id: string;
  name: string;
  isAlive: boolean;
  isConnected: boolean;
  isHost: boolean;
  hasSubmittedNightAction: boolean;
}

export interface PublicRoom {
  code: string;
  players: PublicPlayer[];
  phase: GamePhase;
  round: number;
  votes: VoteState;
  lastEliminated: PublicPlayer | null;
  lastNightSaved: boolean;
  winner: Winner;
  aliveCount: number;
  aliveMafiaCount: number;
}

// Socket event payloads
export interface CreateRoomPayload {
  playerName: string;
}

export interface JoinRoomPayload {
  roomCode: string;
  playerName: string;
}

export interface NightActionPayload {
  targetId: string;
}

export interface VotePayload {
  targetId: string;
}
