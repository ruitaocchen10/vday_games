import type { TileState, DifficultyLevel } from "@/types/connections";

interface ConnectionsTileProps {
  word: string;
  state: TileState;
  difficulty?: DifficultyLevel;
  isSelected: boolean;
  onClick: () => void;
}

export function ConnectionsTile({
  word,
  state,
  difficulty,
  isSelected,
  onClick,
}: ConnectionsTileProps) {
  const getClassName = () => {
    const classes = ["connections-tile"];

    if (state === "solved") {
      classes.push("connections-tile--solved");
      if (difficulty) {
        classes.push(`connections-tile--${difficulty}`);
      }
    } else if (isSelected) {
      classes.push("connections-tile--selected");
    } else {
      classes.push("connections-tile--available");
    }

    return classes.join(" ");
  };

  return (
    <button
      className={getClassName()}
      onClick={onClick}
      disabled={state === "solved"}
    >
      {word}
    </button>
  );
}
