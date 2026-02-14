import { useRef, useEffect } from 'react';
import { CellData, CellPosition, Direction } from '@/types/crossword';
import { CrosswordCell } from './CrosswordCell';

interface CrosswordGridProps {
  grid: CellData[][];
  userGrid: (string | null)[][];
  activeCell: CellPosition | null;
  activeClueNum: number | null | undefined;
  activeDirection: Direction;
  revealedCells: Set<string>;
  checkedCells: Map<string, boolean>;
  onCellClick: (row: number, col: number) => void;
  onKeyDown: (key: string) => void;
}

export function CrosswordGrid({
  grid,
  userGrid,
  activeCell,
  activeClueNum,
  activeDirection,
  revealedCells,
  checkedCells,
  onCellClick,
  onKeyDown,
}: CrosswordGridProps) {
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  // Focus hidden input when a cell is clicked
  useEffect(() => {
    if (activeCell && hiddenInputRef.current) {
      hiddenInputRef.current.focus();
    }
  }, [activeCell]);

  // Get highlighted cells (same word as active cell)
  const getHighlightedCells = (): Set<string> => {
    const highlighted = new Set<string>();
    if (!activeCell || activeClueNum === null) return highlighted;

    grid.forEach((row, r) => {
      row.forEach((cell, c) => {
        const clueNum = activeDirection === 'across' ? cell.acrossClueNum : cell.downClueNum;
        if (clueNum === activeClueNum) {
          highlighted.add(`${r},${c}`);
        }
      });
    });

    return highlighted;
  };

  const highlightedCells = getHighlightedCells();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    // Handle Tab with shift
    if (e.key === 'Tab') {
      onKeyDown(e.key);
      return;
    }

    onKeyDown(e.key);
  };

  const handleInput = (e: React.FormEvent<HTMLInputElement>) => {
    const input = e.currentTarget;
    const value = input.value.toUpperCase();

    if (value && /^[A-Z]$/.test(value)) {
      onKeyDown(value);
    }

    // Clear input for next character
    input.value = '';
  };

  const handleCellClick = (row: number, col: number) => {
    onCellClick(row, col);
    // Focus hidden input to trigger mobile keyboard
    if (hiddenInputRef.current) {
      hiddenInputRef.current.focus();
    }
  };

  return (
    <div className="crossword-grid-wrapper">
      {/* Hidden input for mobile keyboard */}
      <input
        ref={hiddenInputRef}
        type="text"
        inputMode="text"
        autoCapitalize="characters"
        autoComplete="off"
        autoCorrect="off"
        className="crossword-hidden-input"
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        aria-label="Crossword input"
      />

      <div className="crossword-grid">
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const key = `${r},${c}`;
            const isActive = activeCell?.row === r && activeCell?.col === c;
            const isHighlighted = highlightedCells.has(key);
            const isRevealed = revealedCells.has(key);
            const checkState = checkedCells.has(key)
              ? checkedCells.get(key)
                ? 'correct'
                : 'incorrect'
              : null;

            return (
              <CrosswordCell
                key={key}
                row={r}
                col={c}
                letter={userGrid[r][c]}
                solution={cell.solution}
                clueNumber={cell.clueNumber}
                isActive={isActive}
                isHighlighted={isHighlighted}
                isRevealed={isRevealed}
                checkState={checkState}
                onClick={handleCellClick}
              />
            );
          })
        )}
      </div>
    </div>
  );
}
