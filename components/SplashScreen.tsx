"use client";

import { useEffect, useState } from "react";

const SPLASH_SESSION_KEY = "vday_splash_shown";

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const alreadyShown = sessionStorage.getItem(SPLASH_SESSION_KEY);
    if (!alreadyShown) {
      setVisible(true);
      sessionStorage.setItem(SPLASH_SESSION_KEY, "1");

      const fadeTimer = setTimeout(() => {
        setFading(true);
      }, 2500);

      const removeTimer = setTimeout(() => {
        setVisible(false);
      }, 3200);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(removeTimer);
      };
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`splash-overlay ${fading ? "splash-fadeout" : ""}`}
      aria-live="polite"
      aria-label="Happy Valentine's Day"
    >
      {/* Floating background hearts */}
      <span className="float-heart float-heart-1">♥</span>
      <span className="float-heart float-heart-2">♥</span>
      <span className="float-heart float-heart-3">♥</span>
      <span className="float-heart float-heart-4">♥</span>
      <span className="float-heart float-heart-5">♥</span>

      {/* Center content */}
      <div className="splash-content">
        <div className="splash-heart" aria-hidden="true">
          <svg
            viewBox="0 0 100 90"
            xmlns="http://www.w3.org/2000/svg"
            className="splash-heart-svg"
          >
            <path
              d="M50 85 C50 85 5 55 5 28 C5 12 17 2 30 2 C39 2 47 7 50 14 C53 7 61 2 70 2 C83 2 95 12 95 28 C95 55 50 85 50 85Z"
              fill="#ff4d6d"
              stroke="#c9184a"
              strokeWidth="2"
            />
          </svg>
        </div>

        <h1 className="splash-title">Happy Valentine&apos;s Day</h1>
        <p className="splash-subtitle">♥</p>
      </div>
    </div>
  );
}
