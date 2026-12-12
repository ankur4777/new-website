"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import styles from "./creative.module.css";

const duration = 6;

function Citrus() {
  return <g id="slice">
    <circle r="76" fill="#df4b09" cy="9"/>
    <circle r="76" fill="#ff9027"/>
    <circle r="71" fill="#fff3bd"/>
    {Array.from({length:10}, (_,i) => <g key={i} transform={`rotate(${36*i})`}>
      <path d="M3-9 3-62 Q3-67 9-66 Q23-65 34-57 Q38-54 35-50 L8-7 Q3-3 3-9" fill={i%2?"#ff9717":"#ffb31d"}/>
      <path d="M8-58 7-29M16-61 10-33M29-53 14-30" stroke="#ffd862" strokeWidth="3" strokeLinecap="round"/>
    </g>)}
  </g>;
}

function Can() {
  return <g>
    <path d="M-78-162H78Q78-152 88-140V134Q85 149 76 159H-76Q-85 149-88 134V-140Q-78-152-78-162" fill="url(#orange)"/>
    <path d="M-88-137Q0-122 88-137M-87 130Q0 147 87 130" fill="none" stroke="#ffc058" strokeWidth="2"/>
    <g fill="url(#rim)">
      <rect x="-82" y="-169" width="164" height="10" rx="5"/>
      <ellipse cy="-168" rx="80" ry="6"/>
      <rect x="-79" y="156" width="158" height="9" rx="4"/>
    </g>
    <ellipse cy="-168" rx="71" ry="3" fill="#747285"/>
    <path d="M-88 88Q-18 24 88 4V46Q-7 37-88 117Z" fill="#fff376"/>
    <path d="M-88-1Q-30-44 88-65V-36Q-25-29-88 28Z" fill="#ef3c16"/>
    <g textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900">
      <text y="-100" fontSize="12" letterSpacing="2" fill="#562513">CITRUS SODA</text>
      <g transform="rotate(-12) skewX(-9)" fontSize="82" letterSpacing="-8">
        <text x="-3" y="0" fill="#aa2e16">Fizz!</text>
        <text x="-6" y="-6" fill="#fffbde">Fizz!</text>
      </g>
      <g transform="translate(7 69) scale(.55)"><use href="#slice"/></g>
      <text y="130" fontSize="12" fill="#5b2111" letterSpacing="1">ORANGE • 330 ML</text>
    </g>
    <rect x="-88" y="-139" width="176" height="279" rx="5" fill="url(#shine)"/>
    {Array.from({length:42},(_,i)=><circle key={i} cx={((i*29+7)%161)-80} cy={((i*53)%265)-132} r={1+i%4*.62} fill="url(#drop)" />)}
  </g>;
}

export default function Reel() {
  const host = useRef<HTMLDivElement>(null);
  const product = useRef<SVGGElement>(null);
  const left = useRef<SVGGElement>(null);
  const right = useRef<SVGGElement>(null);
  const burst = useRef<SVGGElement>(null);
  const title = useRef<SVGGElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const clock = useRef<HTMLSpanElement>(null);
  const time = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  // Drive the art and scrubber from one playhead, without rendering React on every frame.
  function draw(seconds: number) {
    time.current = seconds;
    const phase = seconds / duration * Math.PI * 2;
    const wave = Math.sin(phase);
    const focus = Math.pow(Math.sin(phase/2), 6);
    const turn = (1-Math.cos(phase))/2;
    product.current?.setAttribute("transform", `translate(${340+124*focus} ${246-13*wave}) rotate(${15-33*turn}) scale(${1.12+.14*focus})`);
    left.current?.setAttribute("transform",`translate(${113-50*focus} ${365+25*wave}) rotate(${-23+100*turn}) scale(1.17 .94)`);
    right.current?.setAttribute("transform",`translate(${578+48*focus} ${91-23*wave}) rotate(${29-130*turn}) scale(.9 .68)`);
    burst.current?.setAttribute("transform",`rotate(${seconds*15} 340 245)`);
    title.current?.setAttribute("transform",`translate(${-360+388*focus} 189) rotate(-8)`);
    if (slider.current) slider.current.value = String(seconds);
    if (clock.current) clock.current.textContent = seconds.toFixed(1)+" / 6 s";
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!media.matches && document.documentElement.dataset.motion !== "off");
    const preference = new MutationObserver(update);
    preference.observe(document.documentElement,{attributes:true,attributeFilter:["data-motion"]});
    media.addEventListener("change", update);
    update();
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync();});
    observer.observe(host.current!);
    document.addEventListener("visibilitychange",sync);
    return () => {
      observer.disconnect(); preference.disconnect();
      document.removeEventListener("visibilitychange",sync);
      media.removeEventListener("change",update);
    };
  },[]);
  useEffect(()=>{
    if(!playing || !visible) return;
    let frame=0, last=performance.now();
    function tick(now:number) {
      const elapsed = now-last;
      if(elapsed>=1000/32) {
        draw((time.current+Math.min(elapsed,100)/1000)%duration);
        last=now;
      }
      frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[playing,visible]);

  return <div className={styles.reel} ref={host}>
    <svg viewBox="0 0 680 490" role="img" aria-label="Animated concept for Fizz, an orange soda, surrounded by citrus slices and a blue sunburst">
      <defs>
        <linearGradient id="orange">
          <stop stopColor="#b6370b"/><stop offset=".09" stopColor="#ff7314"/><stop offset=".38" stopColor="#ff9f1b"/><stop offset=".7" stopColor="#ff7112"/><stop offset=".94" stopColor="#d5420b"/><stop offset="1" stopColor="#ff9924"/>
        </linearGradient>
        <linearGradient id="shine">
          <stop stopColor="#631606" stopOpacity=".26"/><stop offset=".16" stopColor="white" stopOpacity=".3"/><stop offset=".34" stopColor="white" stopOpacity="0"/><stop offset=".7" stopOpacity="0"/><stop offset=".92" stopColor="#622413" stopOpacity=".24"/><stop offset="1" stopColor="#fff" stopOpacity=".25"/>
        </linearGradient>
        <linearGradient id="rim"><stop stopColor="#565665"/><stop offset=".15" stopColor="#fff"/><stop offset=".38" stopColor="#bdbcc7"/><stop offset=".65" stopColor="#efefef"/><stop offset=".9" stopColor="#676372"/><stop offset="1" stopColor="#eee"/></linearGradient>
        <linearGradient id="drop" x2=".4" y2="1"><stop stopColor="white"/><stop offset=".5" stopColor="#fff" stopOpacity=".15"/><stop offset="1" stopColor="#793c11" stopOpacity=".6"/></linearGradient>
        <radialGradient id="shadow"><stop stopColor="#191397" stopOpacity=".62"/><stop offset="1" stopColor="#191397" stopOpacity="0"/></radialGradient>
        <Citrus/>
        <path id="spark" d="M0-28Q2-2 22 0Q2 2 0 28Q-2 2-22 0Q-2-2 0-28" fill="#fffbd8"/>
      </defs>
      <path fill="#3345ea" d="M0 0h680v490H0z"/>
      <g ref={burst}>
        {Array.from({length:16},(_,i)=><path d="M340 245 285-300H395Z" key={i} transform={`rotate(${22.5*i} 340 245)`} fill="#4159f2"/>)}
      </g>
      <ellipse cx="340" cy="453" rx="176" ry="19" fill="url(#shadow)"/>
      <path d="M-70 328Q130 33 339 190T755 154" stroke="#cbf479" strokeWidth="32" fill="none"/>
      <g ref={left} transform="translate(113 365) rotate(-23) scale(1.17 .94)"><use href="#slice"/></g>
      <g ref={right} transform="translate(578 91) rotate(29) scale(.9 .68)"><use href="#slice"/></g>
      <use href="#spark" x="135" y="108"/><use href="#spark" x="556" y="361"/>
      <g ref={title} transform="translate(-360 189)" fill="#fff8b6" fontFamily="Arial, sans-serif" fontSize="78" fontWeight="900" letterSpacing="-6">
        <text>FRESH</text><text y="76">CUT.</text>
      </g>
      <g ref={product} transform="translate(340 246) rotate(15) scale(1.12)"><Can/></g>
    </svg>
    <div className={styles.controls}>
      <button type="button" aria-label={playing?"Pause reel":"Play reel"} onClick={()=>setPlaying(!playing)}>{playing?<Pause size={19} fill="currentColor"/>:<Play size={19} fill="currentColor"/>}</button>
      <input ref={slider} type="range" min="0" max={duration} step=".01" defaultValue="0" aria-label="Reel position in seconds" onInput={e=>{setPlaying(false);draw(Number(e.currentTarget.value));}}/>
      <span ref={clock}>0.0 / 6 s</span>
      <button type="button" aria-label="Restart reel" onClick={()=>{draw(0);setPlaying(true);}}><RotateCcw size={18}/></button>
    </div>
  </div>;
}
