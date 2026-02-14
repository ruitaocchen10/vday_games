// Tile states for Wordle game
export type TileState = "empty" | "tbd" | "correct" | "present" | "absent";

// Game status
export type GameStatus = "playing" | "won" | "lost";

// Letter state map for keyboard coloring
export type LetterState = Record<string, TileState>;

// Individual tile data
export interface Tile {
  letter: string;
  state: TileState;
}

// Board is 6 rows x 5 columns
export type Board = Tile[][];

// Saved game state for persistence
export interface WordleGameState {
  board: Board;
  currentRow: number;
  gameStatus: GameStatus;
  letterStates: LetterState;
  answer: string;
}
