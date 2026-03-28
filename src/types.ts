export type Direction = 'up' | 'down' | 'left' | 'right';

export interface Tile {
  id: number;
  value: number;
  row: number;
  col: number;
}

export interface MoveResult {
  moved: boolean;
  score: number;
  mergedIds: number[];
}

export interface GameState {
  grid: (Tile | null)[][];
  score: number;
  bestScore: number;
  won: boolean;
  over: boolean;
  keepPlaying: boolean;
}

export interface Translations {
  score: string;
  best: string;
  newGame: string;
  gameOver: string;
  youWin: string;
  keepPlaying: string;
}
