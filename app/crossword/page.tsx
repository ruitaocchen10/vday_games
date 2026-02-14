"use client";

import { useEffect } from "react";
import { useCrosswordGame } from "@/hooks/useCrosswordGame";
import { CrosswordGrid } from "@/components/crossword/CrosswordGrid";
import { CrosswordClues } from "@/components/crossword/CrosswordClues";
import { CrosswordControls } from "@/components/crossword/CrosswordControls";
import { BackToHome } from "@/components/BackToHome";
import confetti from "canvas-confetti";
import "./crossword.css";

export default function CrosswordPage() {
  const {
    grid,
    activeCell,
    activeDirection,
    gameStatus,
    handleLetterInput,
    handleBackspace,
    handleArrowKey,
    handleCellClick,
    handleCheck,
    handleReveal,
    handleReset,
    getActiveClue,
    getActiveCells,
  } = useCrosswordGame();

  // Trigger confetti on win
  useEffect(() => {
    if (gameStatus === "won") {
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
    }
  }, [gameStatus]);

  const activeClue = getActiveClue();
  const activeCells = getActiveCells();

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
        <div className="crossword-grid-section">
          <CrosswordGrid
            grid={grid}
            activeCell={activeCell}
            activeCells={activeCells}
            onCellClick={handleCellClick}
            onLetterInput={handleLetterInput}
            onBackspace={handleBackspace}
            onArrowKey={handleArrowKey}
          />

          <CrosswordControls
            gameStatus={gameStatus}
            onCheck={handleCheck}
            onReveal={handleReveal}
            onReset={handleReset}
          />
        </div>

        <CrosswordClues activeClue={activeClue} />
      </div>
    </div>
  );
}
