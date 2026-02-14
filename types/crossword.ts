// Direction for clues
export type Direction = "across" | "down";

// Game status
export type GameStatus = "playing" | "won";

// Individual cell in the grid
export interface Cell {
  letter: string | null; // User's input
  correctLetter: string | null; // The correct answer (null for black squares)
  isBlack: boolean; // Is this a black square?
  number?: number; // Clue number (if this cell starts a word)
}

// Grid is 2D array of cells
export type Grid = Cell[][];

// Clue definition
export interface Clue {
  number: number;
  direction: Direction;
  clue: string;
  answer: string;
  row: number; // Starting position
  col: number;
}

// Active cell position
export interface ActiveCell {
  row: number;
  col: number;
}

// Saved game state for persistence
export interface CrosswordGameState {
  userGrid: Grid;
  gameStatus: GameStatus;
}
