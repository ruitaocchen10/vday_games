"use client";

import { useEffect, useRef } from "react";
import type { Grid, ActiveCell } from "@/types/crossword";
import { CrosswordCell } from "./CrosswordCell";

interface CrosswordGridProps {
  grid: Grid;
  activeCell: ActiveCell | null;
  activeCells: ActiveCell[];
  onCellClick: (row: number, col: number) => void;
  onLetterInput: (letter: string) => void;
  onBackspace: () => void;
  onArrowKey: (direction: "up" | "down" | "left" | "right") => void;
}

export function CrosswordGrid({
  grid,
  activeCell,
  activeCells,
  onCellClick,
  onLetterInput,
  onBackspace,
  onArrowKey,
}: CrosswordGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  // Focus the grid when it mounts or when active cell changes
  useEffect(() => {
    if (gridRef.current) {
      gridRef.current.focus();
    }
  }, [activeCell]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Handle arrow keys
    if (e.key === "ArrowUp") {
      e.preventDefault();
      onArrowKey("up");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      onArrowKey("down");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      onArrowKey("left");
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      onArrowKey("right");
    }
    // Handle backspace
    else if (e.key === "Backspace") {
      e.preventDefault();
      onBackspace();
    }
    // Handle letter input
    else if (e.key.length === 1 && /^[a-zA-Z]$/.test(e.key)) {
      e.preventDefault();
      onLetterInput(e.key);
    }
  };

  const isCellActive = (row: number, col: number): boolean => {
    return activeCell?.row === row && activeCell?.col === col;
  };

  const isCellHighlighted = (row: number, col: number): boolean => {
    return activeCells.some((cell) => cell.row === row && cell.col === col);
  };

  return (
    <div
      ref={gridRef}
      className="crossword-grid"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className="crossword-grid__row">
          {row.map((cell, colIndex) => (
            <CrosswordCell
              key={`${rowIndex}-${colIndex}`}
              cell={cell}
              row={rowIndex}
              col={colIndex}
              isActive={isCellActive(rowIndex, colIndex)}
              isHighlighted={isCellHighlighted(rowIndex, colIndex)}
              onClick={onCellClick}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
