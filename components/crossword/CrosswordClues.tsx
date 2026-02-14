import type { Clue } from "@/types/crossword";
import { ACROSS_CLUES, DOWN_CLUES } from "@/data/crossword";

interface CrosswordCluesProps {
  activeClue: Clue | null;
}

export function CrosswordClues({ activeClue }: CrosswordCluesProps) {
  return (
    <div className="crossword-clues">
      <div className="crossword-clues__section">
        <h2 className="crossword-clues__heading">Across</h2>
        <ul className="crossword-clues__list">
          {ACROSS_CLUES.map((clue) => {
            const isActive =
              activeClue?.number === clue.number &&
              activeClue?.direction === "across";
            return (
              <li
                key={`across-${clue.number}`}
                className={`crossword-clues__item ${
                  isActive ? "crossword-clues__item--active" : ""
                }`}
              >
                <span className="crossword-clues__number">{clue.number}.</span>{" "}
                {clue.clue}
              </li>
            );
          })}
        </ul>
      </div>

      <div className="crossword-clues__section">
        <h2 className="crossword-clues__heading">Down</h2>
        <ul className="crossword-clues__list">
          {DOWN_CLUES.map((clue) => {
            const isActive =
              activeClue?.number === clue.number &&
              activeClue?.direction === "down";
            return (
              <li
                key={`down-${clue.number}`}
                className={`crossword-clues__item ${
                  isActive ? "crossword-clues__item--active" : ""
                }`}
              >
                <span className="crossword-clues__number">{clue.number}.</span>{" "}
                {clue.clue}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
