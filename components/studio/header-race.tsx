"use client";

import { useEffect, useRef } from "react";
import { drawRunner, raceFrame } from "./race-animation";
import styles from "./header-race.module.css";

export default function HeaderRace({ motion, paused }: { motion: boolean; paused: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  const actor = useRef<HTMLButtonElement>(null);
  const human = useRef<HTMLCanvasElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const rope = useRef<HTMLSpanElement>(null);
  const clock = useRef(0);
  const flip = useRef(-2);

  useEffect(() => {
    const lane = scene.current, runner = human.current, button = actor.current;
    const speech = bubble.current, cord = rope.current;
    const ctx = runner?.getContext("2d");
    if (!motion || !lane || !runner || !button || !speech || !cord || !ctx) return;
    const nav = lane.parentElement!.querySelector("nav")!;
    const desktop = nav.querySelector<HTMLElement>(".desktop-nav")!;
    const mobile = nav.querySelector<HTMLElement>(".nav-right")!;
    let span = 0, anchor = 0, rise = 0;
    let request = 0, last = 0;
    const paint = () => {
      const frame = raceFrame(clock.current, anchor);
      const x = frame.position * span;
      button.style.transform = `translate3d(${x}px,${-rise * frame.height}px,0)`;
      runner.style.transform = `scaleX(${frame.direction})`;
      speech.hidden = frame.wave < .25;
      cord.hidden = frame.climb === 0;
      cord.style.transform = `scaleY(${Math.min(1,frame.climb * 2)})`;
      drawRunner(ctx, frame, clock.current - flip.current);
    };
    const measure = () => {
      const bounds = lane.getBoundingClientRect();
      const menu = desktop.offsetWidth ? desktop : mobile;
      const edge = menu.getBoundingClientRect().left - bounds.left;
      span = Math.max(1, bounds.width - button.offsetWidth);
      const point = edge - 7;
      anchor = Math.max(0, Math.min(1, (point - 5 - button.offsetWidth/2) / span));
      cord.style.left = (point - 1) + "px";
      rise = cord.offsetHeight || (desktop.offsetWidth ? 46 : 41);
      rise -= runner.offsetHeight - 3;
      paint();
    };
    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      if (now - last < 1000 / 32) return;
      if (last) clock.current += Math.min(80, now - last) / 1000;
      last = now;
      paint();
    };
    const resume = () => {
      cancelAnimationFrame(request);
      last = 0;
      if (!paused && !document.hidden) request = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(measure);
    [lane, nav, desktop, mobile].forEach(el => observer.observe(el));
    document.addEventListener("visibilitychange", resume);
    measure();
    resume();
    return () => {
      cancelAnimationFrame(request);
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [motion, paused]);

  if (!motion) return null;
  return (
    <div ref={scene} className={styles.scene}>
      <span ref={rope} className={styles.rope} aria-hidden="true" hidden />
      <button ref={actor} className={styles.actor} type="button" disabled={paused}
        aria-label="Make the little athlete do a backflip"
        onClick={() => {
          if (clock.current - flip.current > 1.2) flip.current = clock.current;
        }}>
        <canvas ref={human} width="288" height="156" aria-hidden="true" />
        <span ref={bubble} className={styles.bubble} aria-hidden="true" hidden>Hi!</span>
      </button>
    </div>
  );
}
