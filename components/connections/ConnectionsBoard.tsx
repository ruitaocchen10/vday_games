import type { WordTile, SolvedGroup } from "@/types/connections";
import { ConnectionsTile } from "./ConnectionsTile";

interface ConnectionsBoardProps {
  shuffledWords: WordTile[];
  selectedWords: string[];
  solvedGroups: SolvedGroup[];
  onTileClick: (word: string) => void;
}

export function ConnectionsBoard({
  shuffledWords,
  selectedWords,
  solvedGroups,
  onTileClick,
}: ConnectionsBoardProps) {
  // Filter out solved words from the grid
  const availableWords = shuffledWords.filter((tile) => tile.state !== "solved");

  return (
    <div className="connections-board">
      {/* Solved groups section */}
      {solvedGroups.length > 0 && (
        <div className="solved-groups">
          {solvedGroups.map((group, index) => (
            <div
              key={index}
              className={`solved-group solved-group--${group.difficulty}`}
            >
              <div className="solved-group__category">{group.category}</div>
              <div className="solved-group__words">{group.words.join(", ")}</div>
            </div>
          ))}
        </div>
      )}

      {/* Grid of available words */}
      {availableWords.length > 0 && (
        <div className="connections-grid">
          {availableWords.map((tile) => (
            <ConnectionsTile
              key={tile.word}
              word={tile.word}
              state={tile.state}
              isSelected={selectedWords.includes(tile.word)}
              onClick={() => onTileClick(tile.word)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
