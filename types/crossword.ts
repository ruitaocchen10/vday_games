export type Direction = 'across' | 'down';

export interface Clue {
  number: number;
  direction: Direction;
  clue: string;
  answer: string;       // uppercase
  row: number;          // 0-indexed start position in grid
  col: number;          // 0-indexed start position in grid
  length: number;
}

export interface CellPosition {
  row: number;
  col: number;
}

export interface CellData {
  solution: string | null;  // null = black square
  clueNumber?: number;      // displayed in top-left if present
  acrossClueNum?: number;   // which across clue this cell belongs to
  downClueNum?: number;     // which down clue this cell belongs to
}

export type GameStatus = 'playing' | 'complete';
