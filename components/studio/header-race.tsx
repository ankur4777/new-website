"use client";

import { useEffect, useRef } from "react";
import { drawPuppy, drawRunner, planRoute, raceFrame, type Route } from "./race-animation";
import styles from "./header-race.module.css";

export default function HeaderRace({ motion, paused }: { motion: boolean; paused: boolean }) {
  const scene = useRef<HTMLDivElement>(null);
  const actor = useRef<HTMLButtonElement>(null);
  const human = useRef<HTMLCanvasElement>(null);
  const puppy = useRef<HTMLCanvasElement>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const rope = useRef<HTMLSpanElement>(null);
  const ledge = useRef<HTMLSpanElement>(null);
  const clock = useRef(0);
  const flip = useRef(-2);

  useEffect(() => {
    const lane = scene.current, runner = human.current, button = actor.current;
    const speech = bubble.current, cord = rope.current, pup = puppy.current, glow = ledge.current;
    const ctx = runner?.getContext("2d"), dog = pup?.getContext("2d");
    if (!motion || !lane || !runner || !button || !speech || !cord || !ctx || !pup || !dog || !glow) return;
    const nav = lane.parentElement!.querySelector("nav")!;
    const desktop = Array.from(nav.querySelectorAll<HTMLElement>(".desktop-nav > a, .nav-dropdown > button"));
    const mobile = Array.from(nav.querySelectorAll<HTMLElement>(".wordmark, .nav-contact, .menu-toggle"));
    let route: Route;
    let targets: HTMLElement[] = [];
    let active: HTMLElement | undefined;
    const resetLabel = () => {
      if (!active) return;
      active.style.removeProperty("transform");
      active.style.removeProperty("--landing");
      active = undefined;
    };
    let request = 0, last = 0;

    const paint = () => {
      if (!route) return;
      const f = raceFrame(clock.current, route);
      const target = paused ? undefined : targets[f.menuIndex];
      if (target !== active) resetLabel();
      if (target) {
        active = target;
        target.style.transform = `translateY(${f.dip}px) rotate(${f.tilt}deg) scaleY(${1-f.impact*.08})`;
        target.style.setProperty("--landing", String(Math.min(1, .45 + Math.abs(f.impact))));
      }
      // The canvas starts at the button width and keeps its 96:52 aspect ratio.
      const scale = f.sprite / (44 * 52 / 96);
      button.style.transform = `translate3d(${f.x-22}px,${-f.up}px,0)`;
      runner.style.transform = `scale(${scale*f.direction},${scale})`;
      const dogScale = f.dogSize / 52;
      pup.style.transform = `translate3d(${f.dogX-48}px,0,0) scale(${dogScale*f.dogDirection},${dogScale})`;
      speech.hidden = f.wave < .25;
      if (!speech.hidden) speech.style.transform = `translateX(${f.x}px)`;
      cord.hidden = f.rope === 0;
      cord.style.transform = `translateY(${f.climb ? f.dip : 0}px) scaleY(${f.rope})`;
      const perch = target && !f.climb ? route.ledges[f.menuIndex] : undefined;
      glow.hidden = !perch;
      if (perch) glow.style.transform = `translate3d(${perch.x-10}px,${f.dip-perch.up}px,0) rotate(${f.tilt}deg) scaleX(${.8+.2*f.bend})`;
      drawRunner(ctx, f, clock.current - flip.current);
      drawPuppy(dog, f);
    };

    const measure = () => {
      const bounds = lane.getBoundingClientRect();
      const small = !desktop[0].getClientRects().length;
      const controls = (small ? mobile : desktop).filter(el => el.getClientRects().length);
      const items = controls.map(el => el.getBoundingClientRect());
      if (items.length < 2 || !bounds.width) return;
      // The Expertise button includes extra vertical padding. Use its neighbours'
      // text line to locate the landing instead of the top of its click target.
      const stops = items.map((r, i) => ({
        left: r.left - bounds.left, right: r.right - bounds.left,
        top: (small ? r.top : items[0].top) - bounds.top
          + (controls[i].classList.contains("menu-toggle") ? (r.height - 23) / 2 : 0),
      }));
      route = planRoute(bounds.width, bounds.height, stops, small);
      targets = controls.slice(-route.ledges.length).map(el => el.querySelector<HTMLElement>(".menu-face")!);
      cord.style.left = (route.ropeX - 1) + "px";
      cord.style.height = route.ropeHeight + "px";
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
    [lane, nav, ...desktop, ...mobile].forEach(el => observer.observe(el));
    document.addEventListener("visibilitychange", resume);
    measure();
    resume();
    return () => {
      cancelAnimationFrame(request);
      resetLabel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", resume);
    };
  }, [motion, paused]);

  if (!motion) return null;
  return (
    <div ref={scene} className={styles.scene}>
      <span ref={rope} className={styles.rope} aria-hidden="true" hidden />
      <span ref={ledge} className={styles.perch} aria-hidden="true" hidden />
      <canvas ref={puppy} className={styles.puppy} width="288" height="156" aria-hidden="true" />
      <button ref={actor} className={styles.actor} type="button" disabled={paused}
        aria-label="Make the little athlete do a backflip"
        onClick={() => {
          if (clock.current - flip.current > 1.2) flip.current = clock.current;
        }}>
        <canvas ref={human} width="288" height="156" aria-hidden="true" />
      </button>
      <span ref={bubble} className={styles.bubble} aria-hidden="true" hidden>Hi!</span>
    </div>
  );
}
