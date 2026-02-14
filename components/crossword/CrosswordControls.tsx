import type { GameStatus } from "@/types/crossword";

interface CrosswordControlsProps {
  gameStatus: GameStatus;
  onCheck: () => void;
  onReveal: () => void;
  onReset: () => void;
}

export function CrosswordControls({
  gameStatus,
  onCheck,
  onReveal,
  onReset,
}: CrosswordControlsProps) {
  if (gameStatus === "won") {
    return (
      <div className="crossword-controls">
        <div className="crossword-controls__message">
          <p className="crossword-controls__win-text">
            Puzzle Complete! Well done!
          </p>
        </div>
        <button
          className="crossword-controls__button crossword-controls__button--reset"
          onClick={onReset}
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="crossword-controls">
      <div className="crossword-controls__buttons">
        <button
          className="crossword-controls__button crossword-controls__button--check"
          onClick={onCheck}
        >
          Check Word
        </button>
        <button
          className="crossword-controls__button crossword-controls__button--reveal"
          onClick={onReveal}
        >
          Reveal Word
        </button>
      </div>
    </div>
  );
}
