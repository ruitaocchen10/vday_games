"use client";

import { useEffect, useState } from "react";
import { useWordleGame } from "@/hooks/useWordleGame";
import { BackToHome } from "@/components/BackToHome";
import { WordleBoard } from "@/components/wordle/WordleBoard";
import { WordleKeyboard } from "@/components/wordle/WordleKeyboard";
import { ANSWER } from "@/data/wordle";
import "./wordle.css";

export default function WordlePage() {
  const {
    board,
    currentRow,
    currentGuess,
    gameStatus,
    letterStates,
    shakingRow,
    addLetter,
    removeLetter,
    submitGuess,
  } = useWordleGame();

  const [toast, setToast] = useState<string | null>(null);

  // Handle physical keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameStatus !== "playing") return;

      if (e.key === "Enter") {
        submitGuess();
      } else if (e.key === "Backspace") {
        removeLetter();
      } else if (/^[A-Za-z]$/.test(e.key)) {
        addLetter(e.key.toUpperCase());
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [gameStatus, addLetter, removeLetter, submitGuess]);

  // Handle on-screen keyboard clicks
  const handleKeyPress = (key: string) => {
    if (gameStatus !== "playing") return;

    if (key === "ENTER") {
      submitGuess();
    } else if (key === "BACKSPACE") {
      removeLetter();
    } else {
      addLetter(key);
    }
  };

  // Show toast on game end
  useEffect(() => {
    if (gameStatus === "won") {
      setToast("Genius!");
      setTimeout(() => setToast(null), 2000);
    } else if (gameStatus === "lost") {
      setToast(`The word was ${ANSWER}`);
      setTimeout(() => setToast(null), 3000);
    }
  }, [gameStatus]);

  return (
    <div className="wordle-page">
      <BackToHome />

      <header className="wordle-header">
        <h1 className="wordle-title">Wordle</h1>
        <p className="wordle-subtitle">Guess the word in 6 tries</p>
      </header>

      <WordleBoard
        board={board}
        currentRow={currentRow}
        currentGuess={currentGuess}
        shakingRow={shakingRow}
        gameStatus={gameStatus}
      />

      <WordleKeyboard letterStates={letterStates} onKey={handleKeyPress} />

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
