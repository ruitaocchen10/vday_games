import type { TileState } from "@/types/wordle";

interface WordleTileProps {
  letter: string;
  state: TileState;
  animationDelay?: number; // in milliseconds
  isWinningRow?: boolean;
}

export function WordleTile({
  letter,
  state,
  animationDelay = 0,
  isWinningRow = false,
}: WordleTileProps) {
  const getClassName = () => {
    const classes = ["tile", `tile--${state}`];
    if (state !== "empty" && state !== "tbd") {
      classes.push("tile--flip");
    }
    if (isWinningRow && state === "correct") {
      classes.push("tile--bounce");
    }
    return classes.join(" ");
  };

  return (
    <div
      className={getClassName()}
      style={{
        animationDelay: `${animationDelay}ms`,
      }}
    >
      {letter}
    </div>
  );
}
