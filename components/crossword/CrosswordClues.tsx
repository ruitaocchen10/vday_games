import { useState, useEffect, useRef } from 'react';
import { Clue, Direction } from '@/types/crossword';
import { CLUES } from '@/data/crossword';

interface CrosswordCluesProps {
  activeClueNum: number | null | undefined;
  activeDirection: Direction;
  onClueClick: (clueNum: number, direction: Direction) => void;
}

export function CrosswordClues({
  activeClueNum,
  activeDirection,
  onClueClick,
}: CrosswordCluesProps) {
  const [mobileTab, setMobileTab] = useState<Direction>('across');
  const activeClueRef = useRef<HTMLDivElement>(null);

  // Sync mobile tab with active direction
  useEffect(() => {
    setMobileTab(activeDirection);
  }, [activeDirection]);

  // Auto-scroll to active clue
  useEffect(() => {
    if (activeClueRef.current) {
      activeClueRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeClueNum, activeDirection]);

  const acrossClues = CLUES.filter(c => c.direction === 'across');
  const downClues = CLUES.filter(c => c.direction === 'down');

  const activeClue = CLUES.find(
    c => c.number === activeClueNum && c.direction === activeDirection
  );

  const renderClueList = (clues: Clue[], direction: Direction) => (
    <div className="crossword-clue-list">
      <h3 className="crossword-clue-list__title">
        {direction === 'across' ? 'Across' : 'Down'}
      </h3>
      {clues.map(clue => {
        const isActive = clue.number === activeClueNum && clue.direction === activeDirection;
        return (
          <div
            key={`${direction}-${clue.number}`}
            ref={isActive ? activeClueRef : null}
            className={`crossword-clue ${isActive ? 'crossword-clue--active' : ''}`}
            onClick={() => onClueClick(clue.number, direction)}
          >
            <span className="crossword-clue__number">{clue.number}.</span>{' '}
            <span className="crossword-clue__text">{clue.clue}</span>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="crossword-clues">
      {/* Active clue banner */}
      {activeClue && (
        <div className="crossword-active-clue">
          <strong>{activeClue.number}-{activeClue.direction === 'across' ? 'Across' : 'Down'}:</strong>{' '}
          {activeClue.clue}
        </div>
      )}

      {/* Mobile: Tab view */}
      <div className="crossword-clues-mobile">
        <div className="crossword-clues-tabs">
          <button
            className={`crossword-clues-tab ${mobileTab === 'across' ? 'crossword-clues-tab--active' : ''}`}
            onClick={() => setMobileTab('across')}
          >
            Across
          </button>
          <button
            className={`crossword-clues-tab ${mobileTab === 'down' ? 'crossword-clues-tab--active' : ''}`}
            onClick={() => setMobileTab('down')}
          >
            Down
          </button>
        </div>
        <div className="crossword-clues-panel">
          {mobileTab === 'across' ? renderClueList(acrossClues, 'across') : renderClueList(downClues, 'down')}
        </div>
      </div>

      {/* Desktop: Two columns */}
      <div className="crossword-clues-desktop">
        {renderClueList(acrossClues, 'across')}
        {renderClueList(downClues, 'down')}
      </div>
    </div>
  );
}
