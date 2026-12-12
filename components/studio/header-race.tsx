"use client";

import { useEffect, useRef } from "react";
import { drawRunner, drawDuck, raceFrame } from "./race-animation";
import styles from "./header-race.module.css";

export default function HeaderRace({ motion, paused }: { motion: boolean; paused: boolean }) {
  const track = useRef<HTMLButtonElement>(null);
  const human = useRef<HTMLCanvasElement>(null);
  const duck = useRef<HTMLCanvasElement>(null);
  const clock = useRef(0);
  const flip = useRef(-1);

  useEffect(() => {
    const lane = track.current, runner = human.current, rival = duck.current;
    const ctx = runner?.getContext("2d"), other = rival?.getContext("2d");
    if (!motion || !lane || !runner || !rival || !ctx || !other) return;
    let width = lane.clientWidth;
    let scale = lane.clientHeight / 52;
    let request = 0, last = 0;
    const paint = () => {
      const frame = raceFrame(clock.current);
      const margin = 24 + 30 * scale;
      const span = width - 2 * margin;
      const place = (canvas: HTMLCanvasElement, x: number) => {
        canvas.style.transform = `translate3d(${x - 48 * scale}px,0,0) scaleX(${frame.direction})`;
      };
      place(runner, margin + span * frame.position);
      place(rival, margin + span * frame.duckPosition + frame.duckOffset * scale);
      drawRunner(ctx, frame, clock.current - flip.current);
      drawDuck(other, frame);
    };
    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      if (now - last < 1000 / 40) return;
      if (last) clock.current += Math.min(64, now - last) / 1000;
      last = now;
      paint();
    };
    const resume = () => {
      cancelAnimationFrame(request);
      last = 0;
      if (!paused && !document.hidden) request = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(() => {
      width = lane.clientWidth;
      scale = lane.clientHeight / 52;
      paint();
    });
    observer.observe(lane);
    document.addEventListener("visibilitychange", resume);
    paint();
    resume();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [motion, paused]);

  return (
    <button ref={track} className={styles.track} type="button" disabled={!motion || paused}
      aria-label="Mini athlete racing a duck. Do a backflip"
      title="Tap the track for a backflip!"
      onClick={() => {
        if (clock.current - flip.current > .85) flip.current = clock.current;
      }}>
      <span className={styles.flag} />
      <span className={styles.flag} />
      <canvas ref={duck} width="288" height="156" aria-hidden="true" />
      <canvas ref={human} width="288" height="156" aria-hidden="true" />
    </button>
  );
}
