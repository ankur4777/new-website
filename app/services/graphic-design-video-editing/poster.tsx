"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Download, Shuffle } from "lucide-react";
import styles from "./creative.module.css";

const editions = [
  { name: "Vinyl", image: "needle", title: "Offbeat", caption: "ALL VINYL", colour: 0 },
  { name: "Speaker", image: "bass", title: "Subsonic", caption: "BASS NIGHT", colour: 1 },
  { name: "Mixer", image: "levels", title: "Relay", caption: "LIVE MIX", colour: 2 },
];
const inks = [
  { name: "Citron", hex: "#d5fb54" },
  { name: "Orchid", hex: "#c1aaff" },
  { name: "Coral", hex: "#ff7853" },
  { name: "Sky", hex: "#87ddff" },
  { name: "Paper", hex: "#fff1db" },
];

function printPoster(canvas: HTMLCanvasElement, photo: HTMLImageElement, edition: number, colour: number, title: string, details: string) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const ink = "#151515";
  const paper = inks[colour].hex;
  const bg = edition === 1 ? ink : paper;
  const text = edition === 1 ? paper : ink;
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.textBaseline = "middle";
  ctx.fillStyle = text;
  ctx.font = "bold 32px monospace";
  ctx.fillText("FREQUENCY    /    0" + (edition + 1), 48, 64);
  ctx.textAlign = "right";
  ctx.fillText(editions[edition].caption, 1032, 64);
  ctx.textAlign = "left";
  ctx.fillRect(48, 107, 984, 5);

  // Fit display type to the width of the printed sheet, even with a custom name.
  const headline = (title.trim() || editions[edition].title).toUpperCase();
  ctx.save();
  ctx.font = '900 240px "DM Sans Variable", sans-serif';
  ctx.textBaseline = "alphabetic";
  const size = ctx.measureText(headline);
  const width = size.actualBoundingBoxLeft + size.actualBoundingBoxRight;
  ctx.translate(48, 144);
  ctx.scale(984 / Math.max(width, 1), 264 / Math.max(1, size.actualBoundingBoxAscent + size.actualBoundingBoxDescent));
  ctx.fillText(headline, size.actualBoundingBoxLeft, size.actualBoundingBoxAscent);
  ctx.restore();

  // Screen-print the shot in the selected ink. The mixer edition uses three strips.
  ctx.save();
  ctx.beginPath();
  if (edition === 1) ctx.ellipse(540, 767, 492, 335, 0, 0, 2 * Math.PI);
  else if (edition === 2) {
    for (let i = 0; i < 3; i++) ctx.rect(48 + 335 * i, 445, 314, 648);
  } else ctx.rect(48, 445, 984, 648);
  ctx.clip();
  ctx.filter = "grayscale(1) contrast(1.15) brightness(1.55)";
  ctx.drawImage(photo, -36, 445, 1152, 648);
  ctx.filter = "none";
  ctx.globalCompositeOperation = "multiply";
  ctx.fillStyle = paper;
  ctx.fillRect(0, 424, 1080, 700);
  ctx.restore();

  ctx.save();
  ctx.translate(874, 964);
  ctx.rotate(-.2);
  ctx.beginPath();
  for (let i = 0; i < 48; i++) {
    const r = i % 2 ? 136 : 158;
    ctx.lineTo(Math.cos(i * Math.PI / 24) * r, Math.sin(i * Math.PI / 24) * r);
  }
  ctx.closePath();
  ctx.fillStyle = paper;
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.font = '900 78px "DM Sans Variable", sans-serif';
  ctx.fillText("LIVE", 0, 1);
  ctx.restore();

  ctx.fillStyle = text;
  ctx.fillRect(48, 1130, 984, 5);
  ctx.font = '800 54px "DM Sans Variable", sans-serif';
  ctx.fillText((details.trim() || "Date & venue").toUpperCase(), 48, 1207, 982);
  for (let i = 0; i < 79; i++) {
    ctx.fillRect(48 + 6 * i, 1264, (i * i % 5) + 1, 42);
  }
  ctx.font = "bold 27px monospace";
  ctx.textAlign = "right";
  ctx.fillText("STEREO    /    IN SESSION", 1032, 1286);
  ctx.textAlign = "left";
}

export default function Poster() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [edition, setEdition] = useState(0);
  const [colour, setColour] = useState(0);
  const [title, setTitle] = useState(editions[0].title);
  const [details, setDetails] = useState("16 AUG  /  8 PM  /  NEW DELHI");
  const [status, setStatus] = useState("loading");
  const [photo, setPhoto] = useState<HTMLImageElement | null>(null);
  const image = editions[edition].image;
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = "/creative/" + image + ".webp";
    Promise.all([document.fonts.load('900 96px "DM Sans Variable"'), img.decode()])
      .then(() => { if (active) setPhoto(img); })
      .catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, [image]);

  useEffect(() => {
    if (photo && canvas.current) {
      printPoster(canvas.current, photo, edition, colour, title, details);
      setStatus("ready");
    }
  }, [photo, edition, colour, title, details]);

  function choose(i: number) {
    if (i !== edition) {
      setPhoto(null);
      setStatus("loading");
      if (title === editions[edition].title) setTitle(editions[i].title);
      setEdition(i);
      setColour(editions[i].colour);
    }
  }

  function shuffle() {
    choose((edition + 1 + Math.floor(Math.random() * (editions.length - 1))) % editions.length);
    setColour((colour + 1 + Math.floor(Math.random() * (inks.length - 1))) % inks.length);
  }

  function download() {
    canvas.current?.toBlob(blob => {
      if (!blob) return setStatus("error");
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = "frequency-" + image + ".png";
      link.href = url;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    });
  }

  return (
    <section className={styles.studio} id="poster-studio">
      <div className={styles.wrap}>
        <div className={styles.editor}>
          <span className={styles.kicker}>Poster studio</span>
          <h2>Put your name <br/>on the lineup<span>.</span></h2>
          <p>Remix a frame from Needle Drop into a gig poster. Pick a shot, change the ink and add your event details.</p>
          <div className={styles.tools}>
            <fieldset>
              <legend>Artwork</legend>
              <div className={styles.artOptions}>
                {editions.map(({ name }, i) => <button key={name} aria-pressed={i === edition} onClick={() => choose(i)}>{name}</button>)}
              </div>
            </fieldset>
            <fieldset className={styles.inks}>
              <legend>Ink colour</legend>
              {inks.map(({name,hex}, i) =>
                <button key={name} aria-label={name} title={name} aria-pressed={i === colour}
                  style={{ backgroundColor: hex }} onClick={() => setColour(i)}>{i === colour && <Check size={18}/>}</button>)}
            </fieldset>
            <label>Event name<input maxLength={16} value={title} onChange={e => setTitle(e.target.value)} placeholder={editions[edition].title}/></label>
            <label>Date, time &amp; venue<input maxLength={42} value={details} onChange={e => setDetails(e.target.value)} placeholder="Date & venue"/></label>
            <div className={styles.actions}>
              <button className={styles.cta} onClick={download} disabled={status !== "ready"}>Save PNG <Download size={17}/></button>
              <button onClick={shuffle}><Shuffle size={17}/> Shuffle</button>
            </div>
            {status === "error" && <p role="alert">Couldn’t prepare this poster. Try another artwork.</p>}
          </div>
        </div>
        <div className={styles.print}>
          <canvas ref={canvas} width={1080} height={1350} role="img"
            aria-label={[title || editions[edition].title, details, inks[colour].name, editions[edition].name + " poster"].join(", ")}/>
          <span>Live preview &nbsp; / &nbsp; 1080 × 1350 px</span>
        </div>
      </div>
    </section>
  );
}
