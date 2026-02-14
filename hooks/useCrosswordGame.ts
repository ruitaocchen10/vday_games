import { useState, useEffect, useCallback } from "react";
import type {
  Grid,
  Cell,
  ActiveCell,
  GameStatus,
  Direction,
  Clue,
} from "@/types/crossword";
import {
  GRID_SIZE,
  BLACK_SQUARES,
  ALL_CLUES,
  ACROSS_CLUES,
  DOWN_CLUES,
} from "@/data/crossword";

const GAME_STATE_KEY = "crossword-game-state";
const GAME_COMPLETE_KEY = "crossword-complete";

// Initialize the grid with correct answers and black squares
function createInitialGrid(): Grid {
  // Create empty grid
  const grid: Grid = Array(GRID_SIZE)
    .fill(null)
    .map(() =>
      Array(GRID_SIZE)
        .fill(null)
        .map(() => ({
          letter: null,
          correctLetter: null,
          isBlack: false,
        }))
    );

  // Mark black squares
  BLACK_SQUARES.forEach(([row, col]) => {
    grid[row][col].isBlack = true;
  });

  // Fill in correct answers and clue numbers
  ALL_CLUES.forEach((clue) => {
    const { row, col, answer, direction, number } = clue;

    // Add clue number to starting cell
    grid[row][col].number = number;

    // Fill in correct letters
    for (let i = 0; i < answer.length; i++) {
      const currentRow = direction === "across" ? row : row + i;
      const currentCol = direction === "across" ? col + i : col;

      if (
        currentRow < GRID_SIZE &&
        currentCol < GRID_SIZE &&
        !grid[currentRow][currentCol].isBlack
      ) {
        grid[currentRow][currentCol].correctLetter = answer[i];
      }
    }
  });

  return grid;
}

// Check if the entire grid is correctly filled
function checkCompletion(grid: Grid): boolean {
  for (let row = 0; row < GRID_SIZE; row++) {
    for (let col = 0; col < GRID_SIZE; col++) {
      const cell = grid[row][col];
      if (cell.isBlack) continue;

      // If any non-black cell is empty or incorrect, not complete
      if (
        !cell.letter ||
        cell.letter.toUpperCase() !== cell.correctLetter?.toUpperCase()
      ) {
        return false;
      }
    }
  }
  return true;
}

// Find the cells that belong to a specific clue
function getCellsForClue(clue: Clue): ActiveCell[] {
  const cells: ActiveCell[] = [];
  const { row, col, answer, direction } = clue;

  for (let i = 0; i < answer.length; i++) {
    const currentRow = direction === "across" ? row : row + i;
    const currentCol = direction === "across" ? col + i : col;
    cells.push({ row: currentRow, col: currentCol });
  }

  return cells;
}

// Find the clue for a given cell and direction
function getClueForCell(
  row: number,
  col: number,
  direction: Direction
): Clue | null {
  const clues = direction === "across" ? ACROSS_CLUES : DOWN_CLUES;

  for (const clue of clues) {
    const cells = getCellsForClue(clue);
    const found = cells.some((cell) => cell.row === row && cell.col === col);
    if (found) return clue;
  }

  return null;
}

export function useCrosswordGame() {
  const [grid, setGrid] = useState<Grid>(createInitialGrid);
  const [activeCell, setActiveCell] = useState<ActiveCell | null>(null);
  const [activeDirection, setActiveDirection] = useState<Direction>("across");
  const [gameStatus, setGameStatus] = useState<GameStatus>("playing");

  // Load saved state on mount
  useEffect(() => {
    const savedState = localStorage.getItem(GAME_STATE_KEY);
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setGrid(parsed.userGrid);
        setGameStatus(parsed.gameStatus);
      } catch (error) {
        console.error("Failed to load saved game:", error);
      }
    } else {
      // Set initial active cell to first non-black cell
      for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
          if (!grid[row][col].isBlack) {
            setActiveCell({ row, col });
            return;
          }
        }
      }
    }
  }, []);

  // Save state whenever grid or game status changes
  useEffect(() => {
    if (grid) {
      localStorage.setItem(
        GAME_STATE_KEY,
        JSON.stringify({
          userGrid: grid,
          gameStatus,
        })
      );
    }
  }, [grid, gameStatus]);

  // Check for completion after each change
  useEffect(() => {
    if (gameStatus === "playing" && checkCompletion(grid)) {
      setGameStatus("won");
      localStorage.setItem(GAME_COMPLETE_KEY, "true");
    }
  }, [grid, gameStatus]);

  // Handle letter input
  const handleLetterInput = useCallback(
    (letter: string) => {
      if (!activeCell || gameStatus !== "playing") return;

      const { row, col } = activeCell;
      if (grid[row][col].isBlack) return;

      // Update the cell with the letter
      const newGrid = grid.map((r, rIdx) =>
        r.map((cell, cIdx) => {
          if (rIdx === row && cIdx === col) {
            return { ...cell, letter: letter.toUpperCase() };
          }
          return cell;
        })
      );

      setGrid(newGrid);

      // Move to next cell in active direction
      moveToNextCell();
    },
    [activeCell, grid, gameStatus, activeDirection]
  );

  // Handle backspace
  const handleBackspace = useCallback(() => {
    if (!activeCell || gameStatus !== "playing") return;

    const { row, col } = activeCell;
    if (grid[row][col].isBlack) return;

    // Clear current cell
    const newGrid = grid.map((r, rIdx) =>
      r.map((cell, cIdx) => {
        if (rIdx === row && cIdx === col) {
          return { ...cell, letter: null };
        }
        return cell;
      })
    );

    setGrid(newGrid);

    // Move to previous cell in active direction
    moveToPreviousCell();
  }, [activeCell, grid, gameStatus, activeDirection]);

  // Move to next cell in the current direction
  const moveToNextCell = useCallback(() => {
    if (!activeCell) return;

    let { row, col } = activeCell;

    if (activeDirection === "across") {
      col++;
      while (col < GRID_SIZE && grid[row][col]?.isBlack) {
        col++;
      }
      if (col >= GRID_SIZE) return; // Stay at current cell
    } else {
      row++;
      while (row < GRID_SIZE && grid[row]?.[col]?.isBlack) {
        row++;
      }
      if (row >= GRID_SIZE) return; // Stay at current cell
    }

    setActiveCell({ row, col });
  }, [activeCell, activeDirection, grid]);

  // Move to previous cell in the current direction
  const moveToPreviousCell = useCallback(() => {
    if (!activeCell) return;

    let { row, col } = activeCell;

    if (activeDirection === "across") {
      col--;
      while (col >= 0 && grid[row][col]?.isBlack) {
        col--;
      }
      if (col < 0) return; // Stay at current cell
    } else {
      row--;
      while (row >= 0 && grid[row]?.[col]?.isBlack) {
        row--;
      }
      if (row < 0) return; // Stay at current cell
    }

    setActiveCell({ row, col });
  }, [activeCell, activeDirection, grid]);

  // Handle arrow key navigation
  const handleArrowKey = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      if (!activeCell) return;

      let { row, col } = activeCell;

      switch (direction) {
        case "up":
          row--;
          setActiveDirection("down");
          break;
        case "down":
          row++;
          setActiveDirection("down");
          break;
        case "left":
          col--;
          setActiveDirection("across");
          break;
        case "right":
          col++;
          setActiveDirection("across");
          break;
      }

      // Keep moving until we find a non-black cell or hit the edge
      while (
        row >= 0 &&
        row < GRID_SIZE &&
        col >= 0 &&
        col < GRID_SIZE &&
        grid[row]?.[col]?.isBlack
      ) {
        switch (direction) {
          case "up":
            row--;
            break;
          case "down":
            row++;
            break;
          case "left":
            col--;
            break;
          case "right":
            col++;
            break;
        }
      }

      // Check if we're still within bounds and not on a black square
      if (
        row >= 0 &&
        row < GRID_SIZE &&
        col >= 0 &&
        col < GRID_SIZE &&
        !grid[row][col].isBlack
      ) {
        setActiveCell({ row, col });
      }
    },
    [activeCell, grid]
  );

  // Toggle direction when clicking the same cell
  const handleCellClick = useCallback(
    (row: number, col: number) => {
      if (grid[row][col].isBlack) return;

      if (activeCell && activeCell.row === row && activeCell.col === col) {
        // Toggle direction
        setActiveDirection((prev) => (prev === "across" ? "down" : "across"));
      } else {
        setActiveCell({ row, col });
      }
    },
    [activeCell, grid]
  );

  // Check if current word is correct
  const handleCheck = useCallback(() => {
    if (!activeCell) return;

    const clue = getClueForCell(activeCell.row, activeCell.col, activeDirection);
    if (!clue) return;

    const cells = getCellsForClue(clue);
    let allCorrect = true;

    cells.forEach(({ row, col }) => {
      const cell = grid[row][col];
      if (
        !cell.letter ||
        cell.letter.toUpperCase() !== cell.correctLetter?.toUpperCase()
      ) {
        allCorrect = false;
      }
    });

    // Visual feedback could be added here
    return allCorrect;
  }, [activeCell, activeDirection, grid]);

  // Reveal current word
  const handleReveal = useCallback(() => {
    if (!activeCell) return;

    const clue = getClueForCell(activeCell.row, activeCell.col, activeDirection);
    if (!clue) return;

    const cells = getCellsForClue(clue);
    const newGrid = grid.map((r, rIdx) =>
      r.map((cell, cIdx) => {
        const shouldReveal = cells.some(
          ({ row, col }) => row === rIdx && col === cIdx
        );
        if (shouldReveal) {
          return { ...cell, letter: cell.correctLetter };
        }
        return cell;
      })
    );

    setGrid(newGrid);
  }, [activeCell, activeDirection, grid]);

  // Get current active clue
  const getActiveClue = useCallback((): Clue | null => {
    if (!activeCell) return null;
    return getClueForCell(activeCell.row, activeCell.col, activeDirection);
  }, [activeCell, activeDirection]);

  // Get cells for active clue (for highlighting)
  const getActiveCells = useCallback((): ActiveCell[] => {
    const clue = getActiveClue();
    if (!clue) return [];
    return getCellsForClue(clue);
  }, [getActiveClue]);

  // Reset game
  const handleReset = useCallback(() => {
    const newGrid = createInitialGrid();
    setGrid(newGrid);
    setGameStatus("playing");
    localStorage.removeItem(GAME_STATE_KEY);
    localStorage.removeItem(GAME_COMPLETE_KEY);

    // Set active cell to first non-black cell
    for (let row = 0; row < GRID_SIZE; row++) {
      for (let col = 0; col < GRID_SIZE; col++) {
        if (!newGrid[row][col].isBlack) {
          setActiveCell({ row, col });
          return;
        }
      }
    }
  }, []);

  return {
    grid,
    activeCell,
    activeDirection,
    gameStatus,
    handleLetterInput,
    handleBackspace,
    handleArrowKey,
    handleCellClick,
    handleCheck,
    handleReveal,
    handleReset,
    getActiveClue,
    getActiveCells,
  };
}
