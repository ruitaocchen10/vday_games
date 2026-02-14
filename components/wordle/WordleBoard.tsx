import type { Board, GameStatus } from "@/types/wordle";
import { WordleTile } from "./WordleTile";
import { WORD_LENGTH } from "@/data/wordle";

interface WordleBoardProps {
  board: Board;
  currentRow: number;
  currentGuess: string;
  shakingRow: boolean;
  gameStatus: GameStatus;
}

export function WordleBoard({
  board,
  currentRow,
  currentGuess,
  shakingRow,
  gameStatus,
}: WordleBoardProps) {
  // Check if this is the winning row (all correct tiles)
  const isWinningRow = (rowIndex: number): boolean => {
    if (gameStatus !== "won") return false;
    return board[rowIndex].every((tile) => tile.state === "correct");
  };

  return (
    <div className="wordle-board">
      {board.map((row, rowIndex) => {
        const isCurrentRow = rowIndex === currentRow;
        const isShaking = isCurrentRow && shakingRow;
        const isPastRow = rowIndex < currentRow;

        return (
          <div
            key={rowIndex}
            className={`wordle-row${isShaking ? " wordle-row--shake" : ""}`}
          >
            {row.map((tile, colIndex) => {
              // If it's the current row and not yet submitted, show current guess
              let letter = tile.letter;
              let state = tile.state;

              if (isCurrentRow && !isPastRow) {
                letter = currentGuess[colIndex] || "";
                state = letter ? "tbd" : "empty";
              }

              return (
                <WordleTile
                  key={colIndex}
                  letter={letter}
                  state={state}
                  animationDelay={colIndex * 300} // Stagger by 300ms per tile
                  isWinningRow={isWinningRow(rowIndex)}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
