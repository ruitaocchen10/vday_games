import { useState, useCallback, useEffect } from "react";
import type { Board, GameStatus, LetterState, Tile, TileState, WordleGameState } from "@/types/wordle";
import { ANSWER, MAX_GUESSES, WORD_LENGTH } from "@/data/wordle";
import { useConfetti } from "./useConfetti";

const GAME_STATE_KEY = "game_wordle_state";

// Initialize empty board
const createEmptyBoard = (): Board => {
  return Array.from({ length: MAX_GUESSES }, () =>
    Array.from({ length: WORD_LENGTH }, () => ({
      letter: "",
      state: "empty" as TileState,
    }))
  );
};

export function useWordleGame() {
  const [board, setBoard] = useState<Board>(createEmptyBoard());
  const [currentRow, setCurrentRow] = useState(0);
  const [currentGuess, setCurrentGuess] = useState("");
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [letterStates, setLetterStates] = useState<LetterState>({});
  const [shakingRow, setShakingRow] = useState(false);
  const { triggerConfetti } = useConfetti();

  // Load saved game state on mount
  useEffect(() => {
    const savedState = localStorage.getItem(GAME_STATE_KEY);
    if (savedState) {
      try {
        const state: WordleGameState = JSON.parse(savedState);

        // Validate answer hasn't changed (for development safety)
        if (state.answer === ANSWER) {
          setBoard(state.board);
          setCurrentRow(state.currentRow);
          setGameStatus(state.gameStatus);
          setLetterStates(state.letterStates);
        } else {
          // Answer changed - clear stale save
          localStorage.removeItem(GAME_STATE_KEY);
        }
      } catch (error) {
        // Invalid saved state - clear it
        localStorage.removeItem(GAME_STATE_KEY);
      }
    }
  }, []);

  // Add letter to current guess
  const addLetter = useCallback(
    (letter: string) => {
      if (gameStatus !== "playing") return;
      if (currentGuess.length >= WORD_LENGTH) return;
      setCurrentGuess((prev) => prev + letter.toUpperCase());
    },
    [currentGuess, gameStatus]
  );

  // Remove last letter from current guess
  const removeLetter = useCallback(() => {
    if (gameStatus !== "playing") return;
    setCurrentGuess((prev) => prev.slice(0, -1));
  }, [gameStatus]);

  // Two-pass Wordle evaluation algorithm
  const evaluateGuess = (guess: string): Tile[] => {
    const result: Tile[] = Array.from({ length: WORD_LENGTH }, (_, i) => ({
      letter: guess[i],
      state: "absent" as TileState,
    }));

    const answerLetters = ANSWER.split("");
    const guessLetters = guess.split("");

    // Pass 1: Mark exact matches as correct
    for (let i = 0; i < WORD_LENGTH; i++) {
      if (guessLetters[i] === answerLetters[i]) {
        result[i].state = "correct";
        answerLetters[i] = ""; // Remove from pool
        guessLetters[i] = ""; // Mark as processed
      }
    }

    // Pass 2: Mark remaining letters as present or absent
    for (let i = 0; i < WORD_LENGTH; i++) {
      if (guessLetters[i] === "") continue; // Already correct

      const letterIndex = answerLetters.indexOf(guessLetters[i]);
      if (letterIndex !== -1) {
        result[i].state = "present";
        answerLetters[letterIndex] = ""; // Remove from pool
      }
    }

    return result;
  };

  // Update letter states (only upgrade: absent -> present -> correct)
  const updateLetterStates = (tiles: Tile[]) => {
    setLetterStates((prev) => {
      const updated = { ...prev };
      const priority: Record<TileState, number> = {
        empty: 0,
        tbd: 0,
        absent: 1,
        present: 2,
        correct: 3,
      };

      tiles.forEach((tile) => {
        const currentPriority = priority[updated[tile.letter] || "empty"];
        const newPriority = priority[tile.state];
        if (newPriority > currentPriority) {
          updated[tile.letter] = tile.state;
        }
      });

      return updated;
    });
  };

  // Submit current guess
  const submitGuess = useCallback(() => {
    if (gameStatus !== "playing") return;
    if (currentGuess.length < WORD_LENGTH) {
      // Trigger shake animation
      setShakingRow(true);
      setTimeout(() => setShakingRow(false), 600);
      return;
    }

    // Evaluate the guess
    const evaluatedTiles = evaluateGuess(currentGuess);

    // Compute new board state
    const newBoard = [...board];
    newBoard[currentRow] = evaluatedTiles;

    // Compute new letter states
    const newLetterStates = { ...letterStates };
    const priority: Record<TileState, number> = {
      empty: 0,
      tbd: 0,
      absent: 1,
      present: 2,
      correct: 3,
    };
    evaluatedTiles.forEach((tile) => {
      const currentPriority = priority[newLetterStates[tile.letter] || "empty"];
      const newPriority = priority[tile.state];
      if (newPriority > currentPriority) {
        newLetterStates[tile.letter] = tile.state;
      }
    });

    // Check win/loss condition
    const isWin = evaluatedTiles.every((tile) => tile.state === "correct");
    const isLoss = !isWin && currentRow === MAX_GUESSES - 1;
    const newGameStatus: GameStatus = isWin ? "won" : isLoss ? "lost" : "playing";
    const newCurrentRow = currentRow + 1;

    // Update all state
    setBoard(newBoard);
    setLetterStates(newLetterStates);
    setCurrentRow(newCurrentRow);
    setCurrentGuess("");

    if (isWin) {
      setGameStatus("won");
      triggerConfetti();
      // Save completion immediately (no setTimeout)
      localStorage.setItem("game_wordle_complete", "true");
    } else if (isLoss) {
      setGameStatus("lost");
    }

    // Save game state to localStorage
    const gameState: WordleGameState = {
      board: newBoard,
      currentRow: newCurrentRow,
      gameStatus: newGameStatus,
      letterStates: newLetterStates,
      answer: ANSWER,
    };
    localStorage.setItem(GAME_STATE_KEY, JSON.stringify(gameState));
  }, [currentGuess, currentRow, gameStatus, board, letterStates, triggerConfetti]);

  return {
    board,
    currentRow,
    currentGuess,
    gameStatus,
    letterStates,
    shakingRow,
    addLetter,
    removeLetter,
    submitGuess,
  };
}
