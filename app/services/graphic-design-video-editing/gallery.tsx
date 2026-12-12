"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ChevronsLeftRight, MoveRight, RotateCcw } from "lucide-react";
import styles from "./creative.module.css";

const examples = [
  { name: "Forma", label: "Stationery", formats: "Vector logo · Brand guide · Print artwork" },
  { name: "Rosa", label: "Product launch", formats: "Posters · Social posts · Ad variations" },
  { name: "Needle Drop", label: "Drag to compare grades", formats: "Short reels · Product films · Interviews" },
  { name: "Play", label: "Animated wordmark", formats: "Logo stings · Title cards · Explainers" },
];

function Brand() {
  return <div className={styles.brand} aria-label="Two green business cards with a fan-shaped logo and the name Forma" role="img">
    <div>
      <svg viewBox="0 0 100 100" aria-hidden>{Array.from({length: 11}, (_, i) =>
        <rect key={i} x="47" y="2" width="9" height="50" rx="4" transform={"rotate(" + (i*23-73) + " 50 50)"} fill="currentColor"/>)}</svg>
      Forma
    </div>
    <div><b>Forma®</b><small>Object &amp; furniture design<br/>New Delhi, India</small></div>
  </div>;
}

function Launch() {
  return <div className={styles.launch} role="img" aria-label="Pink Rosa launch poster with a layered crimson flower">
    <div>
      <b>Rosa</b>
      <svg viewBox="-165 -165 330 330" aria-hidden>
        <defs>
          <linearGradient id="petal" x2=".25" y2="1">
            <stop stopColor="#ff8364"/><stop offset=".32" stopColor="#ee3033"/>
            <stop offset=".74" stopColor="#980a38"/><stop offset="1" stopColor="#4c0829"/>
          </linearGradient>
        </defs>
        {Array.from({length: 45}, (_, i) =>
          <path key={i} transform={"rotate(" + i*137.5 + ") scale(" + (1-i*.0207) + ")"}
            d="M0 2 C-36 -13 -103 -161 0 -159 C105 -153 15 -6 0 2" fill="url(#petal)"/>)}
      </svg>
      <span>BOTANICAL SKINCARE &nbsp; / &nbsp; Nº 01</span>
    </div>
  </div>;
}

function Colour() {
  const [split, setSplit] = useState(46);
  return <div className={styles.compare}>
    <div style={{ clipPath: "inset(0 " + (100 - split) + "% 0 0)" }}/>
    <span>Flat</span><span>Graded</span>
    <i style={{left: split + "%"}}><ChevronsLeftRight size={20}/></i>
    <input type="range" value={split} min={0} max={100} aria-label="Compare flat and graded shots"
      onChange={e => setSplit(Number(e.target.value))} />
  </div>;
}

function Wordmark() {
  const [take, setTake] = useState(0);
  return <div className={styles.wordmark}>
    <div key={take} aria-label="Play!" role="img">
      {Array.from("Play!", letter => <b key={letter}>{letter}</b>)}
    </div>
    <button onClick={() => setTake(take + 1)}><RotateCcw size={15}/> Replay</button>
  </div>;
}

const visuals = [Brand, Launch, Colour, Wordmark];

export default function Gallery({ services, enquiry }: {
  services: { title: string; description: string }[];
  enquiry: string;
}) {
  const [index, setIndex] = useState(0);
  const example = examples[index];
  const Visual = visuals[index];
  const selected = services[index];

  return (
    <section className={styles.gallery} id="creative-services">
      <div className={styles.wrap}>
        <span className={styles.kicker}>What we make</span>
        <h2>Explore our services<span>.</span></h2>
        <div className={styles.categories} role="group" aria-label="View a service example">
          {services.map(({title}, i) =>
            <button key={title} onClick={() => setIndex(i)} aria-pressed={i === index}><small aria-hidden>0{i+1}</small>{title}</button>)}
        </div>
        <div className={styles.case}>
          <figure>
            <div className={styles.sample}><Visual/></div>
            <figcaption><b>{example.name}</b> &nbsp; / &nbsp; {example.label}<span>Concept</span></figcaption>
          </figure>
          <div className={styles.caseText}>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <b>{example.formats}</b>
            <Link href={enquiry + "&focus=" + encodeURIComponent(selected.title)}>Discuss {selected.title.toLowerCase()} <ArrowUpRight size={17}/></Link>
            <button onClick={() => setIndex((index+1)%services.length)}>Next example <MoveRight size={21}/></button>
          </div>
        </div>
      </div>
    </section>
  );
}
