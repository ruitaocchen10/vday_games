"use client";

import { useConnectionsGame } from "@/hooks/useConnectionsGame";
import { BackToHome } from "@/components/BackToHome";
import { ConnectionsBoard } from "@/components/connections/ConnectionsBoard";
import { ConnectionsControls } from "@/components/connections/ConnectionsControls";
import "./connections.css";

export default function ConnectionsPage() {
  const {
    shuffledWords,
    selectedWords,
    solvedGroups,
    mistakes,
    gameStatus,
    feedbackMessage,
    toggleWord,
    deselectAll,
    shuffleBoard,
    submitGuess,
  } = useConnectionsGame();

  return (
    <div className="connections-page">
      <BackToHome />

      <header className="connections-header">
        <h1 className="connections-title">Connections</h1>
        <p className="connections-subtitle">
          Find groups of four items that share something in common
        </p>
      </header>

      <ConnectionsBoard
        shuffledWords={shuffledWords}
        selectedWords={selectedWords}
        solvedGroups={solvedGroups}
        onTileClick={toggleWord}
      />

      <ConnectionsControls
        selectedCount={selectedWords.length}
        mistakes={mistakes}
        onShuffle={shuffleBoard}
        onDeselect={deselectAll}
        onSubmit={submitGuess}
        disabled={gameStatus !== "playing"}
      />

      {feedbackMessage && (
        <div className="connections-toast">{feedbackMessage}</div>
      )}
    </div>
  );
}
