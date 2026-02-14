// Difficulty levels (NYT order: easiest to hardest)
export type DifficultyLevel = "easy" | "medium" | "hard" | "tricky";

// A group of 4 related words
export interface Group {
  category: string;
  words: string[];
  difficulty: DifficultyLevel;
}

// Tile states
export type TileState = "available" | "selected" | "solved";

// Game status
export type GameStatus = "playing" | "won" | "lost";

// Individual word tile
export interface WordTile {
  word: string;
  groupIndex: number; // Which group (0-3) this word belongs to
  state: TileState;
}

// Solved group display
export interface SolvedGroup {
  category: string;
  words: string[];
  difficulty: DifficultyLevel;
}

// Saved game state for persistence
export interface ConnectionsGameState {
  shuffledWords: WordTile[];
  solvedGroups: SolvedGroup[];
  mistakes: number;
  gameStatus: GameStatus;
  previousGuesses: string[][]; // Track duplicate submissions
}
