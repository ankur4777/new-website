"use client";

import { useState, useRef } from "react";
import { Check, Download, Shuffle } from "lucide-react";
import styles from "./creative.module.css";

const palettes = [
  { name: "Electric", paper: "#e7ff64", ink: "#151622", accent: "#5240ea" },
  { name: "Sunset", paper: "#ffb6cb", ink: "#381943", accent: "#ef451b" },
  { name: "Ocean", paper: "#162762", ink: "#fff3e5", accent: "#53dbbe" },
  { name: "Ink", paper: "#f6f1e6", ink: "#111116", accent: "#ee3715" },
];
const designs = ["Orbit", "Bloom", "Wave"];

export default function Poster() {
  const [text,setText]=useState("ECHO");
  const [palette,setPalette]=useState(0);
  const [design,setDesign]=useState(0);
  const artwork=useRef<SVGSVGElement>(null);
  const {paper,ink,accent}=palettes[palette];
  const headline=text.trim().toUpperCase() || "ECHO";
  function download() {
    if(!artwork.current) return;
    const svg = new XMLSerializer().serializeToString(artwork.current);
    const url = URL.createObjectURL(new Blob([svg], {type:"image/svg+xml;charset=utf-8"}));
    const a=document.createElement("a");
    a.href=url; a.download="studio-poster.svg"; a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <section className={styles.lab} id="poster-studio">
    <div className={styles.wrap}>
      <div className={styles.editor}>
        <span className={styles.tag}>Poster studio</span>
        <h2>Make it yours.</h2>
        <p>Try a headline, pick a palette and change the artwork. Take the finished poster with you.</p>
        <label htmlFor="poster-title">Headline</label>
        <input id="poster-title" maxLength={12} value={text} placeholder="ECHO" onChange={e=>setText(e.target.value)}/>
        <fieldset><legend>Colour palette</legend>
          <div className={styles.swatches}>{palettes.map((p,i)=><button key={p.name} type="button" aria-label={p.name} title={p.name} aria-pressed={palette===i} onClick={()=>setPalette(i)}>
            <span style={{background:`linear-gradient(120deg,${p.paper} 50%,${p.accent} 50%)`}}/>
            {palette===i&&<Check size={17} strokeWidth={3}/>}
          </button>)}</div>
        </fieldset>
        <fieldset><legend>Artwork</legend>
          <div className={styles.picks}>{designs.map((name,i)=><button type="button" key={name} onClick={()=>setDesign(i)} aria-pressed={i===design}>{name}</button>)}</div>
        </fieldset>
        <div className={styles.actions}>
          <button type="button" className={styles.cta} onClick={download}>Save SVG <Download size={18}/></button>
          <button type="button" className={styles.shuffle} onClick={()=>{setDesign((design+1+Math.floor(Math.random()*2))%3);setPalette((palette+1+Math.floor(Math.random()*3))%4);}}><Shuffle size={18}/> Shuffle</button>
        </div>
      </div>
      <div className={styles.proof}>
        <svg ref={artwork} width="480" height="600" viewBox="0 0 480 600" role="img" aria-label={`${headline} poster in ${palettes[palette].name} colours with ${designs[design]} artwork`} fontFamily="Arial, sans-serif" fill={ink}>
          <rect width="480" height="600" fill={paper}/>
          <path d="M25 54H455M25 549H455" stroke={ink} strokeWidth="2"/>
          <g fontSize="15" fontWeight="bold">
            <text x="25" y="40">STUDIO EDITIONS</text><text x="455" y="40" textAnchor="end">N° 0{design+1}</text>
            <text x="25" y="578">FORM &amp; COLOUR</text><text x="455" y="578" textAnchor="end">EXPERIMENTAL SERIES</text>
          </g>
          <text x="240" y="186" textAnchor="middle" textLength="428" lengthAdjust="spacingAndGlyphs" fontSize="154" fontWeight="900">{headline}</text>
          <g transform="translate(240 370)">
            {design===0 && Array.from({length:20},(_,i)=>
              <ellipse key={i} fill="none" stroke={i<10?accent:ink} strokeWidth="5" rx="156" ry="62" transform={`rotate(${i*9})`}/>)}
            {design===1 && <>{Array.from({length:16},(_,i)=>
              <ellipse key={i} cy="-83" ry="80" rx="34" fill={i%2?accent:ink} transform={`rotate(${i*22.5})`}/>)}<circle r="47" fill={paper}/><circle r="29" fill={ink}/></>}
            {design===2 && Array.from({length:18},(_,i)=>
              <path key={i} d="M-210 0C-90-190 70 190 210 0" transform={`translate(0 ${i*12-102})`} fill="none" stroke={i%3?accent:ink} strokeWidth="10"/>)}
          </g>
        </svg>
      </div>
    </div>
  </section>;
}
