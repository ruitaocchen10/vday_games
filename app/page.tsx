"use client";

import { useEffect, useState } from "react";

type Completions = {
  wordle: boolean;
  connections: boolean;
  crossword: boolean;
};

export default function Home() {
  const [completions, setCompletions] = useState<Completions>({
    wordle: false,
    connections: false,
    crossword: false,
  });
  const [loveletterRevealed, setLoveletterRevealed] = useState(false);

  useEffect(() => {
    const updated: Completions = {
      wordle: localStorage.getItem("game_wordle_complete") === "true",
      connections: localStorage.getItem("game_connections_complete") === "true",
      crossword: localStorage.getItem("game_crossword_complete") === "true",
    };
    setCompletions(updated);

    const allComplete =
      updated.wordle && updated.connections && updated.crossword;
    if (allComplete) {
      const timer = setTimeout(() => setLoveletterRevealed(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const completedCount = Object.values(completions).filter(Boolean).length;

  return (
    <div className="page">
      {/* MASTHEAD */}
      <header className="masthead fade-in fade-in-1">
        <hr className="masthead__rule-top" />
        <hr className="masthead__rule-thin" />
        <p className="masthead__date">Friday, February 14, 2026</p>
        <h1 className="masthead__title">
          The Jasmine <span className="heart">♥</span> Ruitao Times
        </h1>
        <p className="masthead__tagline">Muah</p>
        <hr className="masthead__rule-bottom-thick" />
        <hr className="masthead__rule-bottom-thin" />
      </header>

      {/* EDITION BANNER */}
      <div className="edition-banner fade-in fade-in-2">
        <p className="edition-banner__label">Special Edition</p>
        <p className="edition-banner__subtitle">Valentine&apos;s Day Games</p>
      </div>

      {/* GAME CARDS */}
      <div className="games">
        {/* WORDLE */}
        <a
          href="./wordle/"
          className="game-card fade-in fade-in-3"
          data-game="wordle"
        >
          <svg
            className={`game-card__check${completions.wordle ? " completed" : ""}`}
            viewBox="0 0 22 22"
            fill="none"
          >
            <circle cx="11" cy="11" r="10" fill="#C1272D" />
            <path
              d="M7 11.5L10 14.5L15.5 8.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="game-card__icon">
            <svg viewBox="0 0 48 48" fill="none">
              <rect x="4" y="4" width="11" height="11" rx="2" fill="#6AAA64" />
              <rect
                x="18.5"
                y="4"
                width="11"
                height="11"
                rx="2"
                fill="#C9B458"
              />
              <rect x="33" y="4" width="11" height="11" rx="2" fill="#787C7E" />
              <rect
                x="4"
                y="18.5"
                width="11"
                height="11"
                rx="2"
                fill="#787C7E"
              />
              <rect
                x="18.5"
                y="18.5"
                width="11"
                height="11"
                rx="2"
                fill="#6AAA64"
              />
              <rect
                x="33"
                y="18.5"
                width="11"
                height="11"
                rx="2"
                fill="#C9B458"
              />
              <rect
                x="4"
                y="33"
                width="11"
                height="11"
                rx="2"
                fill="var(--color-rule-light)"
              />
              <rect
                x="18.5"
                y="33"
                width="11"
                height="11"
                rx="2"
                fill="var(--color-rule-light)"
              />
              <rect
                x="33"
                y="33"
                width="11"
                height="11"
                rx="2"
                fill="var(--color-rule-light)"
              />
            </svg>
          </div>
          <div className="game-card__content">
            <h2 className="game-card__title">Wordle</h2>
            <p className="game-card__desc">Guess our word in 6 tries</p>
          </div>
        </a>

        {/* CONNECTIONS */}
        <a
          href="./connections/"
          className="game-card fade-in fade-in-4"
          data-game="connections"
        >
          <svg
            className={`game-card__check${completions.connections ? " completed" : ""}`}
            viewBox="0 0 22 22"
            fill="none"
          >
            <circle cx="11" cy="11" r="10" fill="#C1272D" />
            <path
              d="M7 11.5L10 14.5L15.5 8.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="game-card__icon">
            <svg viewBox="0 0 48 48" fill="none">
              <rect x="2" y="2" width="20" height="20" rx="3" fill="#F9DF6D" />
              <rect x="26" y="2" width="20" height="20" rx="3" fill="#A0C35A" />
              <rect x="2" y="26" width="20" height="20" rx="3" fill="#B0C4EF" />
              <rect
                x="26"
                y="26"
                width="20"
                height="20"
                rx="3"
                fill="#BA81C5"
              />
            </svg>
          </div>
          <div className="game-card__content">
            <h2 className="game-card__title">Connections</h2>
            <p className="game-card__desc">Find the four that go together</p>
          </div>
        </a>

        {/* CROSSWORD */}
        <a
          href="./crossword/"
          className="game-card fade-in fade-in-5"
          data-game="crossword"
        >
          <svg
            className={`game-card__check${completions.crossword ? " completed" : ""}`}
            viewBox="0 0 22 22"
            fill="none"
          >
            <circle cx="11" cy="11" r="10" fill="#C1272D" />
            <path
              d="M7 11.5L10 14.5L15.5 8.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="game-card__icon">
            <svg viewBox="0 0 48 48" fill="none">
              <rect
                x="2"
                y="2"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="17.5"
                y="2"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="33"
                y="2"
                width="13"
                height="13"
                rx="1"
                fill="var(--color-charcoal)"
              />
              <rect
                x="2"
                y="17.5"
                width="13"
                height="13"
                rx="1"
                fill="var(--color-charcoal)"
              />
              <rect
                x="17.5"
                y="17.5"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="33"
                y="17.5"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="2"
                y="33"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="17.5"
                y="33"
                width="13"
                height="13"
                rx="1"
                stroke="var(--color-charcoal)"
                strokeWidth="1.5"
                fill="white"
              />
              <rect
                x="33"
                y="33"
                width="13"
                height="13"
                rx="1"
                fill="var(--color-charcoal)"
              />
            </svg>
          </div>
          <div className="game-card__content">
            <h2 className="game-card__title">Crossword</h2>
            <p className="game-card__desc">How well do you know us?</p>
          </div>
        </a>
      </div>

      {/* PROGRESS TRACKER */}
      <div className="progress fade-in fade-in-5">
        <div className="progress__hearts">
          <span
            className={`progress__heart${completions.wordle ? " filled" : ""}`}
            data-heart="wordle"
          >
            ♥
          </span>
          <span
            className={`progress__heart${completions.connections ? " filled" : ""}`}
            data-heart="connections"
          >
            ♥
          </span>
          <span
            className={`progress__heart${completions.crossword ? " filled" : ""}`}
            data-heart="crossword"
          >
            ♥
          </span>
        </div>
        <p className="progress__text">
          <span>{completedCount}</span> of 3 completed
        </p>
      </div>

      {/* LOVE LETTER (hidden until all games complete) */}
      <div className={`love-letter${loveletterRevealed ? " revealed" : ""}`}>
        <div className="love-letter__envelope">💌</div>
        <h2 className="love-letter__heading">You unlocked a secret message!</h2>
        <p className="love-letter__body">
          Hiiiii Jasmine! I hope you liked this and had a bit of fun. Thanks for
          making me so happy - I'm really blessed to be with you and I hope I
          make you as happy as you make me. I love u so much ♥
        </p>
        <hr className="love-letter__rule" />
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <p className="footer__text">
          Made with <span className="heart-small">♥</span> by Ruitao
        </p>
      </footer>
    </div>
  );
}
