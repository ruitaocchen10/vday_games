import { useState, useCallback, useEffect } from "react";
import type {
  WordTile,
  SolvedGroup,
  GameStatus,
  ConnectionsGameState,
} from "@/types/connections";
import { GROUPS, MAX_MISTAKES } from "@/data/connections";
import { useConfetti } from "./useConfetti";

const GAME_STATE_KEY = "game_connections_state";

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Initialize unshuffled word tiles (deterministic for SSR)
function createUnshuffledBoard(): WordTile[] {
  const tiles: WordTile[] = [];
  GROUPS.forEach((group, groupIndex) => {
    group.words.forEach((word) => {
      tiles.push({
        word,
        groupIndex,
        state: "available",
      });
    });
  });
  return tiles;
}

export function useConnectionsGame() {
  const [shuffledWords, setShuffledWords] = useState<WordTile[]>(createUnshuffledBoard());
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [solvedGroups, setSolvedGroups] = useState<SolvedGroup[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");
  const [previousGuesses, setPreviousGuesses] = useState<string[][]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const { triggerConfetti } = useConfetti();

  // Load saved game state on mount, or shuffle if new game
  useEffect(() => {
    const savedState = localStorage.getItem(GAME_STATE_KEY);
    if (savedState) {
      try {
        const state: ConnectionsGameState = JSON.parse(savedState);
        setShuffledWords(state.shuffledWords);
        setSolvedGroups(state.solvedGroups);
        setMistakes(state.mistakes);
        setGameStatus(state.gameStatus);
        setPreviousGuesses(state.previousGuesses);
      } catch (error) {
        localStorage.removeItem(GAME_STATE_KEY);
        // Shuffle for new game
        setShuffledWords((prev) => shuffleArray(prev));
      }
    } else {
      // No saved state - shuffle the board for new game
      setShuffledWords((prev) => shuffleArray(prev));
    }
  }, []);

  // Save game state
  const saveGameState = useCallback(
    (
      words: WordTile[],
      solved: SolvedGroup[],
      mistakeCount: number,
      status: GameStatus,
      guesses: string[][]
    ) => {
      const gameState: ConnectionsGameState = {
        shuffledWords: words,
        solvedGroups: solved,
        mistakes: mistakeCount,
        gameStatus: status,
        previousGuesses: guesses,
      };
      localStorage.setItem(GAME_STATE_KEY, JSON.stringify(gameState));
    },
    []
  );

  // Toggle word selection
  const toggleWord = useCallback(
    (word: string) => {
      if (gameStatus !== "playing") return;

      const tile = shuffledWords.find((t) => t.word === word);
      if (!tile || tile.state === "solved") return;

      setSelectedWords((prev) => {
        if (prev.includes(word)) {
          return prev.filter((w) => w !== word);
        } else if (prev.length < 4) {
          return [...prev, word];
        }
        return prev; // Max 4 selections
      });
    },
    [shuffledWords, gameStatus]
  );

  // Deselect all
  const deselectAll = useCallback(() => {
    if (gameStatus !== "playing") return;
    setSelectedWords([]);
  }, [gameStatus]);

  // Shuffle board
  const shuffleBoard = useCallback(() => {
    if (gameStatus !== "playing") return;
    setShuffledWords((prev) => shuffleArray(prev));
    setSelectedWords([]);
  }, [gameStatus]);

  // Show temporary feedback message
  const showFeedback = useCallback((message: string, duration = 2000) => {
    setFeedbackMessage(message);
    setTimeout(() => setFeedbackMessage(null), duration);
  }, []);

  // Submit guess
  const submitGuess = useCallback(() => {
    if (gameStatus !== "playing") return;
    if (selectedWords.length !== 4) return;

    // Check for duplicate guess
    const sortedGuess = [...selectedWords].sort();
    const isDuplicate = previousGuesses.some(
      (prev) => JSON.stringify([...prev].sort()) === JSON.stringify(sortedGuess)
    );

    if (isDuplicate) {
      showFeedback("Already guessed!");
      return;
    }

    // Find which groups the selected words belong to
    const selectedTiles = shuffledWords.filter((t) =>
      selectedWords.includes(t.word)
    );
    const groupCounts = new Map<number, number>();
    selectedTiles.forEach((tile) => {
      groupCounts.set(tile.groupIndex, (groupCounts.get(tile.groupIndex) || 0) + 1);
    });

    // Check if all 4 words belong to the same group
    const matchingGroup = Array.from(groupCounts.entries()).find(
      ([_, count]) => count === 4
    );

    if (matchingGroup) {
      // Correct! Mark as solved
      const [groupIndex] = matchingGroup;
      const group = GROUPS[groupIndex];

      const newSolvedGroup: SolvedGroup = {
        category: group.category,
        words: group.words,
        difficulty: group.difficulty,
      };

      const newSolvedGroups = [...solvedGroups, newSolvedGroup];
      const newShuffledWords = shuffledWords.map((tile) =>
        selectedWords.includes(tile.word)
          ? { ...tile, state: "solved" as const }
          : tile
      );

      setSolvedGroups(newSolvedGroups);
      setShuffledWords(newShuffledWords);
      setSelectedWords([]);

      // Check win condition
      if (newSolvedGroups.length === GROUPS.length) {
        setGameStatus("won");
        triggerConfetti();
        localStorage.setItem("game_connections_complete", "true");
        showFeedback("Perfect! You found all connections!");
      } else {
        showFeedback("Correct!");
      }

      const newGuesses = [...previousGuesses, sortedGuess];
      setPreviousGuesses(newGuesses);
      saveGameState(
        newShuffledWords,
        newSolvedGroups,
        mistakes,
        newSolvedGroups.length === GROUPS.length ? "won" : "playing",
        newGuesses
      );
    } else {
      // Incorrect - check for "one away"
      const maxCount = Math.max(...Array.from(groupCounts.values()));
      if (maxCount === 3) {
        showFeedback("One away...");
      }

      const newMistakes = mistakes + 1;
      setMistakes(newMistakes);

      // Check lose condition
      if (newMistakes >= MAX_MISTAKES) {
        setGameStatus("lost");
        showFeedback("Out of guesses!");
      }

      setSelectedWords([]);
      const newGuesses = [...previousGuesses, sortedGuess];
      setPreviousGuesses(newGuesses);
      saveGameState(
        shuffledWords,
        solvedGroups,
        newMistakes,
        newMistakes >= MAX_MISTAKES ? "lost" : "playing",
        newGuesses
      );
    }
  }, [
    selectedWords,
    shuffledWords,
    solvedGroups,
    mistakes,
    gameStatus,
    previousGuesses,
    triggerConfetti,
    showFeedback,
    saveGameState,
  ]);

  return {
    shuffledWords,
    selectedWords,
    solvedGroups,
    mistakes,
    gameStatus,
    feedbackMessage,
    toggleWord,
    deselectAll,
    shuffleBoard,
    submitGuess,
  };
}
