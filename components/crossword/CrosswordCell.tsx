interface CrosswordCellProps {
  row: number;
  col: number;
  letter: string | null;
  solution: string | null;
  clueNumber?: number;
  isActive: boolean;
  isHighlighted: boolean;
  isRevealed: boolean;
  checkState?: "correct" | "incorrect" | null;
  onClick: (row: number, col: number) => void;
}

export function CrosswordCell({
  row,
  col,
  letter,
  solution,
  clueNumber,
  isActive,
  isHighlighted,
  isRevealed,
  checkState,
  onClick,
}: CrosswordCellProps) {
  const isBlack = solution === null;

  const handleClick = () => {
    if (!isBlack) {
      onClick(row, col);
    }
  };

  let cellClass = "crossword-cell";
  if (isBlack) {
    cellClass += " crossword-cell--black";
  }
  if (isActive && !isBlack) {
    cellClass += " crossword-cell--active";
  }
  if (isHighlighted && !isBlack && !isActive) {
    cellClass += " crossword-cell--highlighted";
  }

  let letterClass = "crossword-cell__letter";
  if (isRevealed) {
    letterClass += " crossword-cell__letter--revealed";
  }
  if (checkState === "incorrect") {
    letterClass += " crossword-cell__letter--incorrect";
  }

  return (
    <div className={cellClass} onClick={handleClick}>
      {!isBlack && (
        <>
          {clueNumber && (
            <span className="crossword-cell__number">{clueNumber}</span>
          )}
          {letter && <span className={letterClass}>{letter}</span>}
        </>
      )}
    </div>
  );
}
