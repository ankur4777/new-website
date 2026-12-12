"use client";

import { useState } from "react";
import styles from "./studio-robot.module.css";

const moods = ["curious", "in love", "wearing sunglasses", "surprised"];

// Original vector mascot. The shared motion preference also pauses its idle actions.
export default function StudioRobot({ menuOpen }: { menuOpen: boolean }) {
  const [mood, setMood] = useState(0);
  return (
    <button
      type="button"
      className={styles.robot}
      disabled={menuOpen}
      aria-label={`Pip the robot is ${moods[mood]}. Change expression`}
      title="Say hi to Pip!"
      onClick={() => setMood(value => (value + 1) % moods.length)}
    >
      <svg viewBox="0 0 72 72" aria-hidden="true" key={mood}>
        <defs>
          <linearGradient id="pip-shell" x1="0" y1="0" x2=".5" y2="1">
            <stop stopColor="#fff"/><stop offset=".6" stopColor="#eaebff"/><stop offset="1" stopColor="#a5a9cf"/>
          </linearGradient>
        </defs>
        <g className={styles.bob}>
          <g className={styles.head}>
            <path d="M33 19 30 10" stroke="#b8b6df" strokeWidth="3" />
            <circle cx="30" cy="9" r="4" fill="var(--accent)" />
            <rect x="8" y="26" width="52" height="13" rx="6" fill="var(--accent)" />
            <rect x="12" y="16" width="44" height="31" rx="13" fill="url(#pip-shell)" />
            <rect x="16" y="21" width="36" height="22" rx="10" fill="#17192f" />
            <g className={styles.gaze} fill="var(--mint)">
              {mood === 1 ? <path fill="#ff859e" d="M26 36l-5-5c-3-4 2-7 5-3 3-4 8-1 5 3Zm16 0-5-5c-3-4 2-7 5-3 3-4 8-1 5 3Z"/> :
               mood === 2 ? <path d="M19 27h30l-3 8h-9l-3-6-3 6h-9Z"/> :
               <g className={styles.blink}><rect x="23" y="26" width="5" height="9" rx="2.5"/><rect x="40" y="26" width="5" height="9" rx="2.5"/></g>}
              {mood===3 ? <circle cx="34" cy="37" r="2.6"/> : <path d="M31 36q3 4 6 0" fill="none" stroke="var(--mint)" strokeWidth="1.8" strokeLinecap="round"/>}
            </g>
          </g>
          <path d="M22 49h24l-3 9q-9 9-18 0Z" fill="url(#pip-shell)" />
          <path d="M30 53h8" stroke="#5c5380" strokeWidth="3" strokeLinecap="round"/>
          <rect x="13" y="47" width="8" height="13" rx="4" transform="rotate(25 17 53)" fill="url(#pip-shell)" />
          <g className={styles.wave}>
            <path d="m47 53 8-2 4-6" fill="none" stroke="#9995c6" strokeWidth="4" />
            <rect x="55" y="35" width="10" height="14" rx="5" fill="url(#pip-shell)" />
          </g>
        </g>
      </svg>
    </button>
  );
}
