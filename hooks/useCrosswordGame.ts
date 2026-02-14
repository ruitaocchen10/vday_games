import { useState, useCallback, useMemo, useEffect } from 'react';
import { Direction, CellPosition, CellData, GameStatus } from '@/types/crossword';
import { SOLUTION, CLUES, CELL_NUMBERS, GRID_ROWS, GRID_COLS } from '@/data/crossword';

interface CrosswordGameState {
  userGrid: (string | null)[][];
  activeCell: CellPosition | null;
  activeDirection: Direction;
  activeClueNum: number | null;
  gameStatus: GameStatus;
  revealedCells: Set<string>;
  checkedCells: Map<string, boolean>;
}

export function useCrosswordGame() {
  // Build grid structure from solution
  const grid: CellData[][] = useMemo(() => {
    const result: CellData[][] = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      result[row] = [];
      for (let col = 0; col < GRID_COLS; col++) {
        const key = `${row},${col}`;
        result[row][col] = {
          solution: SOLUTION[row][col],
          clueNumber: CELL_NUMBERS[key],
        };
      }
    }

    // Build clue membership for each cell
    CLUES.forEach(clue => {
      const { row, col, length, direction, number } = clue;
      for (let i = 0; i < length; i++) {
        const r = direction === 'across' ? row : row + i;
        const c = direction === 'across' ? col + i : col;
        if (r >= 0 && r < GRID_ROWS && c >= 0 && c < GRID_COLS) {
          if (direction === 'across') {
            result[r][c].acrossClueNum = number;
          } else {
            result[r][c].downClueNum = number;
          }
        }
      }
    });

    return result;
  }, []);

  // Initialize user grid (empty strings for white cells, null for black)
  const initialUserGrid = useMemo(() => {
    return SOLUTION.map(row => row.map(cell => cell === null ? null : ''));
  }, []);

  // Find first white cell
  const firstWhiteCell = useMemo((): CellPosition => {
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        if (SOLUTION[row][col] !== null) {
          return { row, col };
        }
      }
    }
    return { row: 0, col: 0 };
  }, []);

  // State
  const [userGrid, setUserGrid] = useState<(string | null)[][]>(initialUserGrid);
  const [activeCell, setActiveCell] = useState<CellPosition | null>(firstWhiteCell);
  const [activeDirection, setActiveDirection] = useState<Direction>('across');
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [revealedCells, setRevealedCells] = useState<Set<string>>(new Set());
  const [checkedCells, setCheckedCells] = useState<Map<string, boolean>>(new Map());

  // Get active clue number based on active cell and direction
  const activeClueNum = useMemo(() => {
    if (!activeCell) return null;
    const cell = grid[activeCell.row][activeCell.col];
    const clueNum = activeDirection === 'across' ? cell.acrossClueNum : cell.downClueNum;
    return clueNum ?? null; // Convert undefined to null
  }, [activeCell, activeDirection, grid]);

  // Get all cells in the current word
  const getWordCells = useCallback((clueNum: number | null, direction: Direction): CellPosition[] => {
    if (clueNum === null) return [];
    const clue = CLUES.find(c => c.number === clueNum && c.direction === direction);
    if (!clue) return [];

    const cells: CellPosition[] = [];
    for (let i = 0; i < clue.length; i++) {
      const row = direction === 'across' ? clue.row : clue.row + i;
      const col = direction === 'across' ? clue.col + i : clue.col;
      cells.push({ row, col });
    }
    return cells;
  }, []);

  // Check if puzzle is complete
  const checkCompletion = useCallback(() => {
    for (let row = 0; row < GRID_ROWS; row++) {
      for (let col = 0; col < GRID_COLS; col++) {
        if (SOLUTION[row][col] !== null) {
          if (userGrid[row][col] !== SOLUTION[row][col]) {
            return false;
          }
        }
      }
    }
    return true;
  }, [userGrid]);

  // Handle cell click
  const handleCellClick = useCallback((row: number, col: number) => {
    if (SOLUTION[row][col] === null) return; // Black square

    // If clicking the active cell, toggle direction
    if (activeCell && activeCell.row === row && activeCell.col === col) {
      const cell = grid[row][col];
      const canToggle = cell.acrossClueNum !== undefined && cell.downClueNum !== undefined;
      if (canToggle) {
        setActiveDirection(prev => prev === 'across' ? 'down' : 'across');
      }
    } else {
      // Set new active cell
      const cell = grid[row][col];

      // If this cell has a clue number (word starts here), prioritize that word
      if (cell.clueNumber !== undefined) {
        const clue = CLUES.find(c => c.number === cell.clueNumber);
        if (clue) {
          setActiveDirection(clue.direction);
          setActiveCell({ row, col });
          return;
        }
      }

      // Otherwise, prefer the current direction if available, or switch
      if (activeDirection === 'across' && cell.acrossClueNum === undefined && cell.downClueNum !== undefined) {
        setActiveDirection('down');
      } else if (activeDirection === 'down' && cell.downClueNum === undefined && cell.acrossClueNum !== undefined) {
        setActiveDirection('across');
      }
      setActiveCell({ row, col });
    }
  }, [activeCell, activeDirection, grid]);

  // Move to next/previous cell in a direction
  const moveCell = useCallback((direction: 'up' | 'down' | 'left' | 'right') => {
    if (!activeCell) return;

    const deltas = {
      up: [-1, 0],
      down: [1, 0],
      left: [0, -1],
      right: [0, 1],
    };

    const [dr, dc] = deltas[direction];
    let newRow = activeCell.row + dr;
    let newCol = activeCell.col + dc;

    // Find next white cell in that direction
    while (newRow >= 0 && newRow < GRID_ROWS && newCol >= 0 && newCol < GRID_COLS) {
      if (SOLUTION[newRow][newCol] !== null) {
        setActiveCell({ row: newRow, col: newCol });
        return;
      }
      newRow += dr;
      newCol += dc;
    }
  }, [activeCell]);

  // Handle key input
  const handleKeyDown = useCallback((key: string) => {
    if (!activeCell) return;

    // Arrow keys
    if (key === 'ArrowUp') {
      moveCell('up');
      return;
    }
    if (key === 'ArrowDown') {
      moveCell('down');
      return;
    }
    if (key === 'ArrowLeft') {
      moveCell('left');
      return;
    }
    if (key === 'ArrowRight') {
      moveCell('right');
      return;
    }

    // Tab - jump to next clue
    if (key === 'Tab') {
      const currentClueIndex = CLUES.findIndex(c => c.number === activeClueNum && c.direction === activeDirection);
      const nextClue = CLUES[(currentClueIndex + 1) % CLUES.length];
      setActiveDirection(nextClue.direction);
      const cells = getWordCells(nextClue.number, nextClue.direction);
      if (cells.length > 0) {
        // Find first empty cell or just first cell
        const emptyCell = cells.find(c => !userGrid[c.row][c.col]);
        setActiveCell(emptyCell || cells[0]);
      }
      return;
    }

    // Backspace
    if (key === 'Backspace') {
      const currentLetter = userGrid[activeCell.row][activeCell.col];
      if (currentLetter) {
        // Clear current cell and stay
        const newGrid = userGrid.map(r => [...r]);
        newGrid[activeCell.row][activeCell.col] = '';
        setUserGrid(newGrid);
      } else {
        // Move backward and clear
        const wordCells = getWordCells(activeClueNum, activeDirection);
        const currentIndex = wordCells.findIndex(c => c.row === activeCell.row && c.col === activeCell.col);
        if (currentIndex > 0) {
          const prevCell = wordCells[currentIndex - 1];
          const newGrid = userGrid.map(r => [...r]);
          newGrid[prevCell.row][prevCell.col] = '';
          setUserGrid(newGrid);
          setActiveCell(prevCell);
        }
      }
      return;
    }

    // Letter input (A-Z)
    if (/^[a-zA-Z]$/.test(key)) {
      const letter = key.toUpperCase();
      const newGrid = userGrid.map(r => [...r]);
      newGrid[activeCell.row][activeCell.col] = letter;
      setUserGrid(newGrid);

      // Auto-advance to next empty cell in the same word
      const wordCells = getWordCells(activeClueNum, activeDirection);
      const currentIndex = wordCells.findIndex(c => c.row === activeCell.row && c.col === activeCell.col);

      if (currentIndex >= 0 && currentIndex < wordCells.length - 1) {
        // Find next empty cell in this word
        for (let i = currentIndex + 1; i < wordCells.length; i++) {
          const nextCell = wordCells[i];
          if (!newGrid[nextCell.row][nextCell.col]) {
            setActiveCell(nextCell);
            return;
          }
        }
        // All remaining cells are filled, stay at last cell
        setActiveCell(wordCells[wordCells.length - 1]);
      }

      return;
    }
  }, [activeCell, activeDirection, activeClueNum, userGrid, moveCell, getWordCells]);

  // Handle clue click
  const handleClueClick = useCallback((clueNum: number, direction: Direction) => {
    setActiveDirection(direction);
    const cells = getWordCells(clueNum, direction);
    if (cells.length > 0) {
      // Find first empty cell or just first cell
      const emptyCell = cells.find(c => !userGrid[c.row][c.col]);
      setActiveCell(emptyCell || cells[0]);
    }
  }, [userGrid, getWordCells]);

  // Check current word
  const checkWord = useCallback(() => {
    if (activeClueNum === null) return;

    const cells = getWordCells(activeClueNum, activeDirection);
    const newCheckedCells = new Map(checkedCells);

    cells.forEach(({ row, col }) => {
      const userLetter = userGrid[row][col];
      const correctLetter = SOLUTION[row][col];
      const key = `${row},${col}`;
      if (userLetter) {
        newCheckedCells.set(key, userLetter === correctLetter);
      }
    });

    setCheckedCells(newCheckedCells);

    // Clear after 3 seconds
    setTimeout(() => {
      setCheckedCells(new Map());
    }, 3000);
  }, [activeClueNum, activeDirection, userGrid, checkedCells, getWordCells]);

  // Reveal current word
  const revealWord = useCallback(() => {
    if (activeClueNum === null) return;

    const cells = getWordCells(activeClueNum, activeDirection);
    const newGrid = userGrid.map(r => [...r]);
    const newRevealedCells = new Set(revealedCells);

    cells.forEach(({ row, col }) => {
      newGrid[row][col] = SOLUTION[row][col];
      newRevealedCells.add(`${row},${col}`);
    });

    setUserGrid(newGrid);
    setRevealedCells(newRevealedCells);
  }, [activeClueNum, activeDirection, userGrid, revealedCells, getWordCells]);

  // Check for completion after every grid update
  useEffect(() => {
    if (gameStatus === 'playing' && checkCompletion()) {
      setGameStatus('complete');
      localStorage.setItem('game_crossword_complete', 'true');
    }
  }, [userGrid, gameStatus, checkCompletion]);

  return {
    grid,
    userGrid,
    activeCell,
    activeDirection,
    activeClueNum,
    gameStatus,
    revealedCells,
    checkedCells,
    handleCellClick,
    handleKeyDown,
    handleClueClick,
    checkWord,
    revealWord,
  };
}
