"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import styles from "./creative.module.css";

const shots = [
  { start: 0, label: "Cue", photo: "cue" },
  { start: 2, label: "Macro", photo: "detail" },
  { start: 3.5, label: "Spin", photo: "spin" },
  { start: 6, label: "Bass", photo: "sound" },
  { start: 7, label: "Mix", photo: "mix" },
  { start: 9, label: "Type", photo: "type" },
  { start: 10, label: "Reveal", photo: "sleeve" },
];
const grades = [
  { name: "Original", filter: "none" },
  { name: "Noir", filter: "grayscale(1) contrast(1.15)" },
  { name: "Ice", filter: "hue-rotate(175deg) saturate(.85)" },
];
const duration = 12;
const timeCode = (time: number) => "0:" + String(Math.floor(time)).padStart(2, "0");

export default function Reel() {
  const video = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const manuallyPaused = useRef(false);
  const [cinema, setCinema] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [time, setTime] = useState(0);
  const [grade, setGrade] = useState(0);
  const [error, setError] = useState(false);
  const shot = shots.filter(s => time >= s.start).length - 1;

  useEffect(() => {
    const film = video.current!;
    let visible = false;
    let autoplay = false;
    const sync = () => {
      if (!visible || document.hidden) film.pause();
      else if (autoplay && !manuallyPaused.current) film.play().catch(() => {});
    };
    const motion = () => {
      const setting = document.documentElement.dataset.motion;
      autoplay = setting ? setting === "on" : !matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!autoplay) film.pause();
      else sync();
    };
    const observe = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .18;
      sync();
    }, { threshold: [0, .18] });
    const preferences = new MutationObserver(motion);
    const fullscreen = () => setExpanded(document.fullscreenElement === player.current);
    motion();
    observe.observe(film);
    preferences.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    document.addEventListener("visibilitychange", sync);
    document.addEventListener("fullscreenchange", fullscreen);
    return () => {
      observe.disconnect();
      preferences.disconnect();
      document.removeEventListener("visibilitychange", sync);
      document.removeEventListener("fullscreenchange", fullscreen);
      film.pause();
    };
  }, []);

  function toggle() {
    const film = video.current!;
    manuallyPaused.current = !film.paused;
    if (film.paused) film.play().catch(() => {});
    else film.pause();
  }

  function seek(seconds: number) {
    video.current!.currentTime = seconds;
    setTime(seconds);
  }

  async function expand() {
    if (cinema) return setCinema(false);
    if (document.fullscreenElement) return document.exitFullscreen();
    if (document.fullscreenEnabled) {
      try {
        await player.current!.requestFullscreen();
        return;
      } catch {
        // Embedded previews may advertise fullscreen but deny the request.
      }
    }
    setCinema(true);
  }

  function cinemaKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!cinema) return;
    if (event.key === "Escape") setCinema(false);
    if (event.key !== "Tab") return;
    const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, input, a");
    const first = controls[0], last = controls[controls.length - 1];
    if (event.shiftKey && event.target === first || !event.shiftKey && event.target === last) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  return (
    <div className={styles.reel}>
      <div className={styles.filmTitle}>
        <b>Needle Drop</b><span>Concept film</span><span>12 sec</span>
      </div>
      <div className={styles.slot}>
        <div className={cinema ? styles.player + " " + styles.cinema : styles.player} ref={player}
          role={cinema ? "dialog" : "group"} aria-modal={cinema || undefined}
          aria-label="Needle Drop player" onKeyDown={cinemaKeys}>
          <div className={styles.screen}>
            <video
              ref={video}
              aria-label="Needle Drop. A record spins, the needle touches down and speakers pulse to an instrumental beat before the album sleeve slides into view."
              src="/creative/needle-drop.mp4"
              poster="/creative/cover.webp"
              playsInline muted={muted} loop preload="metadata"
              style={{ filter: grades[grade].filter }}
              onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
              onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
              onError={() => setError(true)}
            />
            {!error && <button className={styles.playSurface} onClick={toggle} aria-label={playing ? "Pause film" : "Play film"}>
              {!playing && time === 0 && <span><Play fill="currentColor" size={23}/></span>}
            </button>}
          </div>
          {error ? <a className={styles.fallback} href="/creative/needle-drop.mp4" download>Download the film (MP4)</a> :
            <div className={styles.transport}>
              <button onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
                {playing ? <Pause size={17} fill="currentColor"/> : <Play size={17} fill="currentColor"/>}
              </button>
              <button onClick={() => setMuted(!muted)} aria-label={muted ? "Turn sound on" : "Mute sound"}>
                {muted ? <VolumeX size={19}/> : <Volume2 size={19}/>}
              </button>
              <span>{timeCode(time)}</span>
              <input type="range" min={0} max={duration} step={.01} value={time} aria-label="Seek in film"
                aria-valuetext={timeCode(time) + " of 0:12"}
                onChange={e => seek(Number(e.target.value))}
                style={{backgroundImage: "linear-gradient(90deg, var(--orange) " + time/duration*100 + "%, #565656 0)"}}/>
              <span>0:12</span>
              <button onClick={expand} aria-label={expanded || cinema ? "Exit full screen" : "Full screen"}>
                {expanded || cinema ? <Minimize2 size={17}/> : <Maximize2 size={17}/>}
              </button>
            </div>}
        </div>
      </div>
      {!error && <>
        <div className={styles.shots} role="group" aria-label="Jump to a shot">
          {shots.map(({start, label, photo}, i) =>
            <button key={label} onClick={() => seek(start)} aria-current={i === shot ? "step" : undefined}
              aria-label={"Jump to " + label + " at " + start + " seconds"}>
              <Image src={"/creative/" + photo + ".webp"} width={232} height={130} alt="" unoptimized/>
              <span>{label}</span>
            </button>
          )}
        </div>
        <div className={styles.grades} role="group" aria-label="Colour grade">
          <span>Colour grade</span>
          {grades.map(({name}, i) => <button key={name} aria-pressed={grade === i} onClick={() => setGrade(i)}>{name}</button>)}
        </div>
      </>}
    </div>
  );
}
