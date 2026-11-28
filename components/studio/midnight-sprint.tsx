"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import {
  ArrowLeft,
  ArrowRight,
  Flag,
  Heart,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Trophy,
  Zap,
} from "lucide-react";
import {
  activateTurbo,
  advanceDrive,
  createDrive,
  DRIVE_SECONDS,
  driveScore,
  steerDrive,
  type DriveMode,
  type DrivePhase,
  type DriveRound,
} from "@/lib/drive-game";
import { renderDrive } from "@/lib/drive-renderer";
import styles from "./midnight-sprint.module.css";

const paints = [
  { name: "Lilac", value: "#bda2f5" },
  { name: "Mint", value: "#8adfc5" },
  { name: "Coral", value: "#eea086" },
];
const modes: DriveMode[] = ["cruise", "rush"];
const bestKey = (mode: DriveMode) => `studio-midnight-sprint-v1-${mode}`;
function readBest(mode: DriveMode) {
  try {
    const value = Number(localStorage.getItem(bestKey(mode)));
    return Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
  } catch {
    return 0;
  }
}
function snapshot(round: DriveRound) {
  return {
    score: driveScore(round),
    seconds: Math.max(0, Math.ceil(DRIVE_SECONDS - round.elapsed)),
    lives: round.lives,
    charge: round.charge,
    turbo: round.turboFor > 0,
    shield: round.shield,
    bolts: round.bolts,
    nearMisses: round.nearMisses,
    lane: round.targetLane,
    hits: round.hits,
  };
}

export default function MidnightSprint() {
  const round = useRef(createDrive());
  const board = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const size = useRef({ width: 800, height: 500 });
  const lowMotion = useRef(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const [phase, setPhase] = useState<DrivePhase>("ready");
  const [mode, setMode] = useState<DriveMode>("cruise");
  const [paint, setPaint] = useState(paints[0].value);
  const [hud, setHud] = useState(() => snapshot(round.current));
  const [best, setBest] = useState({ cruise: 0, rush: 0 });
  const bestRef = useRef(best);
  const [newBest, setNewBest] = useState(false);
  const [supported, setSupported] = useState(true);
  const [announcement, setAnnouncement] = useState("");

  const draw = useCallback(() => {
    if (context.current)
      renderDrive(
        context.current,
        round.current,
        size.current.width,
        size.current.height,
        paint,
        lowMotion.current,
      );
  }, [paint]);

  const pause = useCallback(() => {
    if (round.current.phase !== "playing") return;
    round.current.phase = "paused";
    setHud(snapshot(round.current));
    setPhase("paused");
    setAnnouncement("Race paused. Resume whenever you are ready.");
  }, []);

  const finish = useCallback(() => {
    const state = round.current;
    const score = driveScore(state);
    const previousBest = Math.max(
      bestRef.current[state.mode],
      readBest(state.mode),
    );
    const nextBest = Math.max(previousBest, score);
    bestRef.current = { ...bestRef.current, [state.mode]: nextBest };
    setBest(bestRef.current);
    setNewBest(score > previousBest);
    try {
      localStorage.setItem(bestKey(state.mode), String(nextBest));
    } catch {
      /* The game also works without browser storage. */
    }
    setHud(snapshot(state));
    setPhase("finished");
    setAnnouncement(
      `Run complete. ${score} points. ${score > previousBest ? "A new personal best." : `Personal best ${nextBest}.`}`,
    );
  }, []);

  useEffect(() => {
    const loadBest = () => {
      bestRef.current = { cruise: readBest("cruise"), rush: readBest("rush") };
      setBest(bestRef.current);
    };
    loadBest();
    window.addEventListener("storage", loadBest);
    return () => window.removeEventListener("storage", loadBest);
  }, []);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    context.current = element.getContext("2d");
    if (!context.current) {
      setSupported(false);
      return;
    }
    const resize = () => {
      const bounds = element.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      size.current = { width: bounds.width, height: bounds.height };
      element.width = Math.round(bounds.width * ratio);
      element.height = Math.round(bounds.height * ratio);
      context.current?.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => observer.disconnect();
  }, [draw]);

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const preferences = () => {
      lowMotion.current =
        media.matches || document.documentElement.dataset.motion === "off";
      draw();
    };
    preferences();
    media.addEventListener("change", preferences);
    const observer = new MutationObserver(preferences);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    const visibility = () => {
      if (document.hidden) pause();
    };
    const intersection = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.15) pause();
      },
      { threshold: [0, 0.15] },
    );
    if (board.current) intersection.observe(board.current);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("blur", pause);
    return () => {
      media.removeEventListener("change", preferences);
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("blur", pause);
    };
  }, [draw, pause]);

  useEffect(() => {
    if (phase !== "playing") {
      draw();
      return;
    }
    let frame = 0,
      previous = 0,
      lastHud = 0;
    const animate = (now: number) => {
      if (round.current.phase !== "playing") return;
      const delta = previous ? (now - previous) / 1000 : 0;
      previous = now;
      // Pause on a large stall instead of sending traffic through the player unseen.
      if (delta > 0.35) {
        pause();
        return;
      }
      const nextPhase = advanceDrive(round.current, delta);
      draw();
      if (now - lastHud > 80 || nextPhase === "finished") {
        setHud(snapshot(round.current));
        lastHud = now;
      }
      if (nextPhase === "finished") {
        finish();
        return;
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [phase, draw, pause, finish]);

  const focusBoard = () => board.current?.focus({ preventScroll: true });
  const start = () => {
    const seed = crypto.getRandomValues(new Uint32Array(1))[0];
    round.current = createDrive(mode, seed);
    round.current.phase = "playing";
    setNewBest(false);
    setHud(snapshot(round.current));
    setPhase("playing");
    setAnnouncement(
      "Race started. Steer with Left and Right or A and D. Collect bolts, avoid traffic. Space activates charged turbo.",
    );
    focusBoard();
  };
  const resume = () => {
    round.current.phase = "playing";
    setPhase("playing");
    setAnnouncement("Race resumed.");
    focusBoard();
  };
  const garage = () => {
    round.current = createDrive(mode);
    setHud(snapshot(round.current));
    setPhase("ready");
    setNewBest(false);
  };
  const steer = (direction: number) => {
    steerDrive(round.current, direction);
    setHud(snapshot(round.current));
    focusBoard();
  };
  const turbo = () => {
    if (activateTurbo(round.current)) {
      setHud(snapshot(round.current));
      setAnnouncement(
        "Turbo active for three seconds. Traffic protection and double pickup points.",
      );
    }
    focusBoard();
  };
  const keyboard = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as HTMLElement).closest("button")) return;
    const key = event.key.toLowerCase();
    if (
      !["arrowleft", "arrowright", "a", "d", " ", "p", "escape"].includes(key)
    )
      return;
    event.preventDefault();
    if (key === "p" || key === "escape") {
      if (round.current.phase === "playing") pause();
      else if (round.current.phase === "paused") resume();
      return;
    }
    if (event.repeat) return;
    if (key === " ") turbo();
    else steer(key === "arrowleft" || key === "a" ? -1 : 1);
  };
  const beginSwipe = (event: PointerEvent<HTMLCanvasElement>) => {
    if (round.current.phase !== "playing") return;
    swipeStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
    focusBoard();
  };
  const endSwipe = (event: PointerEvent<HTMLCanvasElement>) => {
    const startPoint = swipeStart.current;
    swipeStart.current = null;
    if (!startPoint || round.current.phase !== "playing") return;
    const dx = event.clientX - startPoint.x,
      dy = event.clientY - startPoint.y;
    if (Math.abs(dx) > 22 && Math.abs(dx) > Math.abs(dy)) steer(Math.sign(dx));
    else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      const bounds = event.currentTarget.getBoundingClientRect();
      steer(event.clientX < bounds.left + bounds.width / 2 ? -1 : 1);
    }
  };

  return (
    <section className={styles.section} aria-labelledby="midnight-sprint-title">
      <div className={styles.container}>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>TAKE A LITTLE DETOUR</span>
            <h2 id="midnight-sprint-title">
              Meet your next
              <br />
              <em>45-second obsession.</em>
            </h2>
          </div>
          <p>
            A little proof that websites can do more. Pick your car, dodge the
            traffic and chase your personal best.
          </p>
        </div>
        <div
          ref={board}
          className={styles.game}
          tabIndex={0}
          role="group"
          aria-label="Midnight Sprint driving game"
          aria-describedby="sprint-controls"
          data-phase={phase}
          data-lane={hud.lane}
          data-score={hud.score}
          onKeyDown={keyboard}
          onBlur={(event) => {
            if (
              !event.currentTarget.contains(event.relatedTarget as Node | null)
            )
              pause();
          }}
        >
          <div className={styles.topbar}>
            <div className={styles.brand}>
              <Flag size={18} />
              <strong>
                MIDNIGHT<span>SPRINT</span>
              </strong>
            </div>
            <div className={styles.hud}>
              <div>
                <span>SCORE</span>
                <strong>{String(hud.score).padStart(4, "0")}</strong>
              </div>
              <div>
                <span>BEST · {mode.toUpperCase()}</span>
                <strong>{String(best[mode]).padStart(4, "0")}</strong>
              </div>
              <div>
                <span>TIME</span>
                <strong>
                  {hud.seconds}
                  <small>s</small>
                </strong>
              </div>
            </div>
            <button
              className={styles.pauseButton}
              aria-label={phase === "paused" ? "Resume race" : "Pause race"}
              disabled={phase !== "playing" && phase !== "paused"}
              onClick={phase === "paused" ? resume : pause}
            >
              {phase === "paused" ? <Play size={17} /> : <Pause size={17} />}
            </button>
          </div>
          <div className={styles.arena}>
            <div className={styles.stage}>
              <canvas
                ref={canvas}
                className={styles.canvas}
                style={{ touchAction: phase === "playing" ? "none" : "pan-y" }}
                onPointerDown={beginSwipe}
                onPointerUp={endSwipe}
                onPointerCancel={() => {
                  swipeStart.current = null;
                }}
                role="img"
                aria-label="A three-lane neon highway. Use the steering controls to dodge traffic and collect energy."
              />
              <div className={styles.roadHud}>
                <span aria-label={`${hud.lives} lives remaining`}>
                  {[0, 1, 2].map((index) => (
                    <Heart
                      key={index}
                      size={16}
                      fill={index < hud.lives ? "currentColor" : "none"}
                      style={{ opacity: index < hud.lives ? 1 : 0.3 }}
                    />
                  ))}
                </span>
                {hud.shield && (
                  <span className={styles.shield}>
                    <ShieldCheck size={15} /> Shield
                  </span>
                )}
                {hud.turbo && (
                  <span className={styles.turboLabel}>
                    <Zap size={14} /> TURBO
                  </span>
                )}
              </div>
              {phase !== "playing" && (
                <div className={styles.overlay}>
                  <div className={styles.overlayCard}>
                    {!supported ? (
                      <>
                        <h3>A browser pit stop.</h3>
                        <p>
                          Your browser could not start the game canvas. Try
                          opening this page in a current browser.
                        </p>
                      </>
                    ) : (
                      <>
                        <span className={styles.overlayIcon}>
                          {phase === "finished" ? (
                            <Trophy size={25} />
                          ) : phase === "paused" ? (
                            <Pause size={24} />
                          ) : (
                            <Flag size={25} />
                          )}
                        </span>
                        <span className={styles.overlayLabel}>
                          {phase === "finished"
                            ? newBest
                              ? "NEW PERSONAL BEST"
                              : "RUN COMPLETE"
                            : phase === "paused"
                              ? "TAKE YOUR TIME"
                              : "THREE LANES. ONE OPEN ROAD."}
                        </span>
                        <h3>
                          {phase === "finished" ? (
                            round.current.endedBy === "time" ? (
                              "Finish line, found."
                            ) : (
                              "A bold little detour."
                            )
                          ) : phase === "paused" ? (
                            "Parked for a moment."
                          ) : (
                            <>
                              Ready to make
                              <br />a little getaway?
                            </>
                          )}
                        </h3>
                        <p>
                          {phase === "ready"
                            ? "Collect energy. Dodge traffic. Charge your turbo. How far can you go?"
                            : phase === "paused"
                              ? "Your time and score are right where you left them."
                              : `${hud.score.toLocaleString()} points · ${hud.bolts} energy pickups · ${hud.nearMisses} close calls`}
                        </p>
                        <button
                          className={styles.playButton}
                          onClick={phase === "paused" ? resume : start}
                        >
                          {phase === "paused" ? (
                            <Play size={17} />
                          ) : phase === "finished" ? (
                            <RotateCcw size={17} />
                          ) : (
                            <ArrowRight size={17} />
                          )}{" "}
                          {phase === "paused"
                            ? "Back to the road"
                            : phase === "finished"
                              ? "Race again"
                              : "Start your engine"}
                        </button>
                        {phase !== "ready" && (
                          <button
                            className={styles.garageButton}
                            onClick={garage}
                          >
                            Back to garage
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className={styles.controls}>
              <div className={styles.steering}>
                <button
                  aria-label="Steer left"
                  disabled={phase !== "playing"}
                  onClick={() => steer(-1)}
                >
                  <ArrowLeft size={22} />
                </button>
                <button
                  aria-label="Steer right"
                  disabled={phase !== "playing"}
                  onClick={() => steer(1)}
                >
                  <ArrowRight size={22} />
                </button>
              </div>
              <div className={styles.charge}>
                <div aria-label={`${hud.charge} of 3 energy charges`}>
                  {[0, 1, 2].map((index) => (
                    <i key={index} data-filled={index < hud.charge} />
                  ))}
                </div>
                <span>
                  {hud.turbo
                    ? "Turbo active"
                    : hud.charge === 3
                      ? "Ready for a boost"
                      : "Collect 3 energy"}
                </span>
              </div>
              <button
                className={styles.boostButton}
                disabled={phase !== "playing" || hud.charge < 3 || hud.turbo}
                onClick={turbo}
              >
                <Zap size={17} /> Turbo <span>SPACE</span>
              </button>
            </div>
            <aside
              className={styles.sidebar}
              aria-label="Game settings and instructions"
            >
              <div className={styles.garage}>
                <span className={styles.panelLabel}>YOUR GARAGE</span>
                <h3>Make it your ride.</h3>
                <div
                  className={styles.paintPicker}
                  role="group"
                  aria-label="Car paint"
                >
                  {paints.map((color) => (
                    <button
                      key={color.name}
                      style={{ background: color.value }}
                      aria-label={`${color.name} car`}
                      aria-pressed={paint === color.value}
                      disabled={phase === "playing"}
                      onClick={() => setPaint(color.value)}
                    >
                      {paint === color.value && <span />}
                    </button>
                  ))}
                </div>
                <div
                  className={styles.modePicker}
                  role="group"
                  aria-label="Race difficulty"
                >
                  {modes.map((item) => (
                    <button
                      key={item}
                      aria-pressed={mode === item}
                      disabled={phase === "playing" || phase === "paused"}
                      onClick={() => {
                        setMode(item);
                        round.current = createDrive(item);
                        setHud(snapshot(round.current));
                        setPhase("ready");
                      }}
                    >
                      {item === "cruise" ? "Cruise" : "Rush"}
                    </button>
                  ))}
                </div>
                <p>
                  {mode === "cruise"
                    ? "A smoother start. Traffic picks up as you go."
                    : "A faster road from the first second. Stay sharp."}
                </p>
              </div>
              <div className={styles.howTo}>
                <span className={styles.panelLabel}>THE QUICK GUIDE</span>
                <div>
                  <Zap size={18} />
                  <p>
                    <strong>Collect energy</strong>
                    <span>+100 points. Three pickups charge turbo.</span>
                  </p>
                </div>
                <div>
                  <ShieldCheck size={18} />
                  <p>
                    <strong>Find a shield</strong>
                    <span>Mint pickups cover one traffic hit.</span>
                  </p>
                </div>
                <div>
                  <Heart size={18} />
                  <p>
                    <strong>Keep your cool</strong>
                    <span>Three lives. Close passes add 25 points.</span>
                  </p>
                </div>
              </div>
              <div className={styles.bestNote}>
                <Trophy size={16} />
                <span>Your personal best is saved in this browser.</span>
              </div>
            </aside>
          </div>
        </div>
        <p id="sprint-controls" className={styles.instructions}>
          <span>
            <kbd>←</kbd>
            <kbd>→</kbd> or <kbd>A</kbd>
            <kbd>D</kbd> to steer · <kbd>Space</kbd> for turbo · <kbd>P</kbd> to
            pause
          </span>
          <span>On touch, swipe the road or tap the arrows.</span>
        </p>
        <span className={styles.srOnly} role="status" aria-live="polite">
          {announcement}
        </span>
      </div>
    </section>
  );
}
