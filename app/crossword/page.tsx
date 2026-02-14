"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { BackToHome } from "@/components/BackToHome";
import { useCrosswordGame } from "@/hooks/useCrosswordGame";
import { CrosswordGrid } from "@/components/crossword/CrosswordGrid";
import { CrosswordClues } from "@/components/crossword/CrosswordClues";
import { WIN_MESSAGE } from "@/data/crossword";
import "./crossword.css";

export default function CrosswordPage() {
  const {
    grid,
    userGrid,
    activeCell,
    activeDirection,
    activeClueNum,
    gameStatus,
    revealedCells,
    checkedCells,
    handleCellClick,
    handleKeyDown,
    handleClueClick,
    checkWord,
    revealWord,
  } = useCrosswordGame();

  const [hasTriggeredConfetti, setHasTriggeredConfetti] = useState(false);

  // Trigger confetti when puzzle is complete
  useEffect(() => {
    if (gameStatus === 'complete' && !hasTriggeredConfetti) {
      const duration = 3000;
      const end = Date.now() + duration;
      const colors = ["#C1272D", "#E8434A", "#E8A0A0", "#F2CDCD", "#C5A55A"];

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: colors,
        });
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: colors,
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      };

      frame();
      setHasTriggeredConfetti(true);
    }
  }, [gameStatus, hasTriggeredConfetti]);

  return (
    <div className="crossword-page">
      <BackToHome />

      <header className="crossword-header">
        <h1 className="crossword-title">Crossword</h1>
        <p className="crossword-subtitle">
          A cozy little puzzle made just for you
        </p>
      </header>

      <div className="crossword-container">
        {gameStatus === 'complete' && (
          <div className="crossword-win">
            <p className="crossword-win__message">{WIN_MESSAGE}</p>
          </div>
        )}

        <div className="crossword-main">
          <CrosswordGrid
            grid={grid}
            userGrid={userGrid}
            activeCell={activeCell}
            activeClueNum={activeClueNum}
            activeDirection={activeDirection}
            revealedCells={revealedCells}
            checkedCells={checkedCells}
            onCellClick={handleCellClick}
            onKeyDown={handleKeyDown}
          />

          <CrosswordClues
            activeClueNum={activeClueNum}
            activeDirection={activeDirection}
            onClueClick={handleClueClick}
          />
        </div>

        {gameStatus === 'playing' && (
          <div className="crossword-toolbar">
            <button className="crossword-toolbar__button" onClick={checkWord}>
              Check Word
            </button>
            <button className="crossword-toolbar__button" onClick={revealWord}>
              Reveal Word
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
