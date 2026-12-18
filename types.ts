
export type Color = 'primary' | 'warning' | 'success' | 'danger' | 'purple' | 'wood';

export interface Shape {
  id: string;
  matrix: boolean[][];
  color: string;
}

export type GridCell = string | null;

export enum Screen {
  HOME = 'home',
  GAME = 'game',
  LEADERBOARD = 'leaderboard'
}

export interface Player {
  id: number;
  name: string;
  score: number;
  league: string;
  rank: number;
  avatar: string;
}
