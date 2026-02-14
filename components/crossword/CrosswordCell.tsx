import type { Cell } from "@/types/crossword";

interface CrosswordCellProps {
  cell: Cell;
  row: number;
  col: number;
  isActive: boolean;
  isHighlighted: boolean;
  onClick: (row: number, col: number) => void;
}

export function CrosswordCell({
  cell,
  row,
  col,
  isActive,
  isHighlighted,
  onClick,
}: CrosswordCellProps) {
  const handleClick = () => {
    onClick(row, col);
  };

  if (cell.isBlack) {
    return <div className="crossword-cell crossword-cell--black" />;
  }

  const classes = [
    "crossword-cell",
    isActive && "crossword-cell--active",
    isHighlighted && "crossword-cell--highlighted",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={handleClick}>
      {cell.number && <span className="crossword-cell__number">{cell.number}</span>}
      <span className="crossword-cell__letter">{cell.letter || ""}</span>
    </div>
  );
}
