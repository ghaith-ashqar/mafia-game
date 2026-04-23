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

export interface PublicPlayer {
  id: string;
  name: string;
  isAlive: boolean;
  isConnected: boolean;
  isHost: boolean;
  hasSubmittedNightAction: boolean;
}

export interface VoteState {
  votes: Record<string, string>;
  result: string | null;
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

export interface InspectorEntry {
  targetName: string;
  isMafia: boolean;
  round: number;
}

export interface MafiaTeamMember {
  id: string;
  name: string;
}
