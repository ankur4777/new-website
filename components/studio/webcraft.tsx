"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties, type DragEvent } from "react";
import styles from "./webcraft.module.css";

const SECONDS = 60;
const blocks = [
  { id: "nav", label: "Navigation", icon: "☰", hint: "Help visitors find their way" },
  { id: "hero", label: "Hero banner", icon: "◩", hint: "Introduce the brand" },
  { id: "services", label: "Services", icon: "▦", hint: "Show what the business offers" },
  { id: "products", label: "Product grid", icon: "▤", hint: "Display products or packages" },
  { id: "gallery", label: "Gallery", icon: "▧", hint: "Showcase visual work" },
  { id: "reviews", label: "Reviews", icon: "☆", hint: "Build customer confidence" },
  { id: "contact", label: "Contact form", icon: "✉", hint: "Capture enquiries" },
  { id: "footer", label: "Footer", icon: "▁", hint: "Complete the page" },
] as const;
type Block = (typeof blocks)[number]["id"];
const themes = [
  { id: "forest", label: "Forest", ink: "#183b2e", accent: "#b4d57b", bg: "#eaf1df" },
  { id: "sunset", label: "Sunset", ink: "#733b2d", accent: "#f6a96c", bg: "#fff0dd" },
  { id: "ocean", label: "Ocean", ink: "#144a69", accent: "#8bdce6", bg: "#e3f4f8" },
  { id: "mono", label: "Studio", ink: "#252637", accent: "#c7b8ff", bg: "#efedf9" },
] as const;
type Theme = (typeof themes)[number]["id"];
type Brief = { name: string; type: string; mark: string; title: string; intro: string; items: string[]; action: string; theme: Theme; order: Block[] };
const briefs: Brief[] = [
  { name: "Bloom & Co.", type: "Business", mark: "✳", title: "Grow with intention.", intro: "Thoughtful solutions for a better tomorrow.", items: ["Strategy", "Design", "Consulting"], action: "Get in touch", theme: "forest", order: ["nav","hero","services","reviews","contact","footer"] },
  { name: "Sunday Kitchen", type: "Restaurant", mark: "✺", title: "Good food. Good mood.", intro: "Fresh ingredients, unforgettable flavours.", items: ["Seasonal menu","Chef's specials","Private dining"], action: "Book a table", theme: "sunset", order: ["nav","hero","gallery","reviews","contact","footer"] },
  { name: "FORM / 01", type: "Online store", mark: "◈", title: "Made for every day.", intro: "Objects that make the ordinary extraordinary.", items: ["Everyday tote","Studio lamp","Ceramic set"], action: "Shop collection", theme: "mono", order: ["nav","hero","products","reviews","footer"] },
  { name: "Awaybound", type: "Travel", mark: "✈", title: "Somewhere new awaits.", intro: "Discover your next unforgettable escape.", items: ["Mountain retreat","Coastal escape","City explorer"], action: "Explore trips", theme: "ocean", order: ["nav","hero","products","gallery","contact","footer"] },
  { name: "Studio North", type: "Portfolio", mark: "✦", title: "Ideas made visible.", intro: "Independent creative work with a point of view.", items: ["Brand identity","Digital design","Editorial"], action: "View projects", theme: "mono", order: ["nav","hero","gallery","services","contact","footer"] },
];

function grade(brief: Brief, selected: Block[], theme: Theme, responsive: boolean, optimized: boolean) {
  const required = brief.order;
  const matched = required.filter(id => selected.includes(id)).length;
  const extras = selected.filter(id => !required.includes(id)).length;
  const content = Math.max(0, Math.round(60 * matched / required.length) - extras * 5);
  const ordered = required.slice(1).filter((id, i) => selected.includes(id) && selected.includes(required[i]) && selected.indexOf(required[i]) < selected.indexOf(id)).length;
  const structure = Math.round(15 * ordered / (required.length - 1));
  const design = theme === brief.theme ? 10 : 0;
  const mobile = responsive ? 10 : 0;
  const speed = optimized ? 5 : 0;
  return { content, structure, design, mobile, speed, total: content + structure + design + mobile + speed };
}
const labelFor = (id: Block) => blocks.find(block => block.id === id)!.label;
const bestKey = (brief: Brief) => "studio-webcraft-v1-" + brief.name;
function readBest(brief: Brief) {
  try { const n = Number(localStorage.getItem(bestKey(brief))); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; }
  catch { return 0; }
}

function SiteBlock({ id, brief, optimized }: { id: Block; brief: Brief; optimized: boolean }) {
  switch(id) {
    case "nav": return <div className={styles.siteNav}><strong>{brief.mark} {brief.name}</strong><span>Home　Explore　Contact</span></div>;
    case "hero": return <div className={styles.siteHero}><div><small>WELCOME TO {brief.name.toUpperCase()}</small><strong>{brief.title}</strong><p>{brief.intro}</p><span className={styles.fakeCta}>{brief.action} ↗</span></div><div className={styles.heroArt} data-optimized={optimized} aria-hidden="true"><i/><i/><b>{brief.mark}</b></div></div>;
    case "services":
    case "products":
    case "gallery": return <div className={styles.siteContent}><strong>{id === "services" ? "What we do" : id === "products" ? "Discover our collection" : "A closer look"}</strong><div className={styles.siteCards}>{brief.items.map((item,i) => <div key={item}><i data-index={i} aria-hidden="true">{id === "gallery" ? brief.mark : id === "products" ? "◈" : "✦"}</i><b>{item}</b><small>{id === "products" ? "Explore more ↗" : "Discover the details"}</small></div>)}</div></div>;
    case "reviews": return <div className={styles.siteReview}><span>★★★★★</span><strong>“A wonderful experience from start to finish.”</strong><small>— A happy customer</small></div>;
    case "contact": return <div className={styles.siteContact}><strong>Let's talk.</strong><div><span>Your email address</span><b>Send enquiry ↗</b></div></div>;
    case "footer": return <div className={styles.siteFooter}><strong>{brief.mark} {brief.name}</strong><span>© {brief.name} · Privacy · Contact</span></div>;
  }
}

export default function Webcraft() {
  const [level, setLevel] = useState(0);
  const [phase, setPhase] = useState<"ready" | "playing" | "finished">("ready");
  const [selected, setSelected] = useState<Block[]>([]);
  const [theme, setTheme] = useState<Theme>("mono");
  const [responsive, setResponsive] = useState(false);
  const [optimized, setOptimized] = useState(false);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [deadline, setDeadline] = useState(0);
  const [seconds, setSeconds] = useState(SECONDS);
  const [best, setBest] = useState(0);
  const [dragging, setDragging] = useState<Block | null>(null);
  const [notice, setNotice] = useState("");
  const brief = briefs[level];
  const palette = themes.find(item => item.id === theme)!;
  const scores = grade(brief, selected, theme, responsive, optimized);
  const score = scores.total * 10 + (scores.total === 100 ? seconds * 5 : 0);
  const running = phase === "playing";
  const displayBlocks = phase === "ready" ? brief.order : selected;
  const displayPalette = phase === "ready" ? themes.find(item => item.id === brief.theme)! : palette;
  const previewStyle = { "--site-ink": displayPalette.ink, "--site-accent": displayPalette.accent, "--site-bg": displayPalette.bg } as CSSProperties;

  useEffect(() => { setBest(readBest(brief)); }, [brief]);
  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setSeconds(remaining);
      if (remaining === 0) setPhase("finished");
    };
    tick();
    const timer = window.setInterval(tick, 100);
    return () => window.clearInterval(timer);
  }, [deadline, running]);
  useEffect(() => {
    if (phase !== "finished") return;
    const next = Math.max(readBest(brief), score);
    setBest(next);
    try { localStorage.setItem(bestKey(brief), String(next)); } catch {}
  }, [phase, score, brief]);

  function reset(nextLevel = level) {
    setLevel(nextLevel); setPhase("ready"); setSelected([]); setTheme("mono");
    setResponsive(false); setOptimized(false); setDevice("desktop"); setSeconds(SECONDS);
    setDragging(null); setNotice("");
  }
  function start(nextLevel = level) {
    reset(nextLevel); setDeadline(Date.now() + SECONDS * 1000); setPhase("playing");
    setNotice("Challenge started. Add components in the requested order.");
  }
  function publish() {
    if (!running) return;
    setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    setPhase("finished"); setDragging(null); setNotice("Challenge complete. Your score is ready.");
  }
  function add(id: Block) {
    if (!running || Date.now() >= deadline) return;
    setSelected(old => old.includes(id) ? old : [...old, id]); setNotice(labelFor(id) + " added.");
  }
  function remove(id: Block) {
    if (!running || Date.now() >= deadline) return;
    setSelected(old => old.filter(item => item !== id)); setNotice(labelFor(id) + " removed.");
  }
  function move(id: Block, to: number) {
    if (!running || Date.now() >= deadline) return;
    setSelected(old => {
      if (!old.includes(id) || to < 0 || to >= old.length) return old;
      const next = old.filter(item => item !== id); next.splice(to, 0, id); return next;
    });
  }
  function drop(event: DragEvent, target?: Block) {
    event.preventDefault();
    if (!running || Date.now() >= deadline) return;
    const id = dragging;
    setDragging(null);
    if (!id) return;
    setSelected(old => {
      if (id === target) return old;
      const next = old.filter(item => item !== id);
      const position = target ? next.indexOf(target) : next.length;
      next.splice(position < 0 ? next.length : position, 0, id);
      return next;
    });
    setNotice(labelFor(id) + " placed.");
  }

  return <section className={styles.section} id="webcraft" aria-labelledby="webcraft-title">
    <div className={styles.container}>
      <header className={styles.heading}>
        <div><span className={styles.eyebrow}><i/> THE INTERACTIVE STUDIO / 01</span><h2 id="webcraft-title">Think like a developer.<br/><em>Build like a pro.</em></h2></div>
        <p>Experience the work behind a great website. Take a real-world client brief, assemble a page and launch your design before the clock runs out. No coding required.</p>
      </header>
      <div className={styles.game}>
        <div className={styles.topbar}>
          <div className={styles.brand}><span>&lt;/&gt;</span><div><strong>WEB<span>CRAFT</span></strong><small>THE WEBSITE BUILDER GAME</small></div></div>
          <div className={styles.stat}><small>LEVEL</small><strong>{String(level + 1).padStart(2,"0")}<span> / 05</span></strong></div>
          <div className={styles.stat}><small>POINTS</small><strong>{phase === "ready" ? "0000" : String(score).padStart(4,"0")}</strong></div>
          <div className={styles.stat}><small>BEST</small><strong>{String(best).padStart(4,"0")}</strong></div>
          <div className={styles.timer} data-urgent={running && seconds <= 10}><small>TIME LEFT</small><strong>{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</strong></div>
        </div>
        <div className={styles.progress} role="progressbar" aria-label="Time remaining" aria-valuemin={0} aria-valuemax={60} aria-valuenow={seconds}><i style={{width: (seconds / SECONDS * 100) + "%"}}/></div>
        <div className={styles.levels} aria-label="Choose a client challenge">
          {briefs.map((item,i) => <button key={item.name} type="button" disabled={running} aria-pressed={i === level} onClick={() => reset(i)}><span>{item.mark}</span><div><small>0{i+1}</small><strong>{item.type}</strong></div></button>)}
        </div>
        <div className={styles.workspace}>
          <aside className={styles.library} aria-label="Component library">
            <div className={styles.panelTitle}><span>01</span><strong>Components</strong></div>
            <p>Tap or drag into the canvas.</p>
            <div className={styles.blockList}>{blocks.map(block => <button type="button" key={block.id} title={block.hint} disabled={!running || selected.includes(block.id)} draggable={running && !selected.includes(block.id)} onDragStart={e => {setDragging(block.id); e.dataTransfer.setData("text/plain", block.id); e.dataTransfer.effectAllowed="move";}} onDragEnd={() => setDragging(null)} onClick={() => add(block.id)}><span>{block.icon}</span><b>{block.label}</b><i>{selected.includes(block.id) ? "✓" : "+"}</i></button>)}</div>
            <div className={styles.panelTitle}><span>02</span><strong>Design system</strong></div>
            <div className={styles.swatches}>{themes.map(item => <button type="button" key={item.id} disabled={!running} aria-pressed={(phase === "ready" ? brief.theme : theme) === item.id} onClick={() => setTheme(item.id)}><i style={{background:item.ink}}/><span>{item.label}</span></button>)}</div>
            <div className={styles.panelTitle}><span>03</span><strong>Launch checks</strong></div>
            <label className={styles.check}><input type="checkbox" checked={responsive} disabled={!running} onChange={e => setResponsive(e.target.checked)}/><span>Responsive layout<small>Adapt to phones</small></span></label>
            <label className={styles.check}><input type="checkbox" checked={optimized} disabled={!running} onChange={e => setOptimized(e.target.checked)}/><span>Optimize assets<small>Lightweight artwork</small></span></label>
          </aside>
          <div className={styles.editor}>
            <div className={styles.editorBar}><div><i/> LIVE WEBSITE PREVIEW</div><div className={styles.devices}><button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")} aria-label="Desktop preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5m-5 0h10"/></svg></button><button type="button" aria-pressed={device === "mobile"} onClick={() => setDevice("mobile")} aria-label="Mobile preview"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg></button></div></div>
            <div className={styles.canvas} onDragOver={e => {if(running) e.preventDefault();}} onDrop={e => drop(e)}>
              <div className={styles.browser} data-device={device} data-responsive={phase === "ready" || responsive} style={previewStyle}>
                <div className={styles.browserBar}><span><i/><i/><i/></span><small>{brief.name.toLowerCase().replace(/[^a-z0-9]+/g,"").replace(/-$/,"")}.demo</small><b>↗</b></div>
                <div className={styles.site}>
                  {displayBlocks.length === 0 && <div className={styles.empty}><span>+</span><strong>Your canvas awaits.</strong><p>Add a component to begin building.</p></div>}
                  {displayBlocks.map((id,i) => <div key={id} className={styles.siteBlock} draggable={running} onDragStart={e => {setDragging(id); e.dataTransfer.setData("text/plain",id); e.dataTransfer.effectAllowed="move";}} onDragEnd={() => setDragging(null)} onDragOver={e => {if(running) e.preventDefault();}} onDrop={e => {e.stopPropagation();drop(e,id);}}>
                    {running && <div className={styles.blockToolbar}><span>{labelFor(id)}</span><div><button type="button" disabled={i === 0} onClick={() => move(id,i-1)} aria-label={"Move "+labelFor(id)+" up"}>↑</button><button type="button" disabled={i === selected.length-1} onClick={() => move(id,i+1)} aria-label={"Move "+labelFor(id)+" down"}>↓</button><button type="button" onClick={() => remove(id)} aria-label={"Remove "+labelFor(id)}>×</button></div></div>}
                    <SiteBlock id={id} brief={brief} optimized={phase === "ready" || optimized}/>
                  </div>)}
                  {running && selected.length > 0 && <div className={styles.dropZone}>＋ Drop another component here</div>}
                </div>
              </div>
              {phase === "ready" && <div className={styles.startOverlay}><div><span>CLIENT CHALLENGE / 0{level+1}</span><strong>{brief.name}</strong><p>Build the requested website in 60 seconds.</p><button type="button" className={styles.primary} onClick={() => start()}>Start challenge <span>↗</span></button><small>5 client briefs · no coding needed</small></div></div>}
            </div>
            <div className={styles.editorFoot}><span><i/> {phase === "ready" ? "Example website" : "Preview updates live"}</span><span>{displayBlocks.length} sections · {device} view</span></div>
            {running && <div className={styles.editorPublish}><button type="button" className={styles.primary} onClick={publish}>Publish demo <span>↗</span></button></div>}
          </div>
          <aside className={styles.brief} aria-label="Client brief and score">
            <div className={styles.panelTitle}><span>04</span><strong>Client brief</strong></div>
            <div className={styles.client}><span>{brief.mark}</span><div><strong>{brief.name}</strong><small>{brief.type} website</small></div></div>
            <p>Build these sections in this order:</p>
            <ol className={styles.requirements}>{brief.order.map(id => <li key={id} data-done={selected.includes(id)}><i>{selected.includes(id) ? "✓" : "○"}</i>{labelFor(id)}</li>)}</ol>
            <div className={styles.targetTheme}><span>Brand palette</span><strong><i style={{background: themes.find(item => item.id === brief.theme)!.ink}}/>{themes.find(item => item.id === brief.theme)!.label}</strong></div>
            <div className={styles.scoreHeading}><strong>Build score</strong><b>{phase === "ready" ? "—" : scores.total}<small>/100</small></b></div>
            <div className={styles.metrics}>{([["Content",scores.content,60],["Structure",scores.structure,15],["Brand match",scores.design,10],["Responsive",scores.mobile,10],["Optimization",scores.speed,5]] as const).map(([name,value,max]) => <div key={name}><span>{name}<b>{value}/{max}</b></span><div><i style={{width: (value/max*100)+"%"}}/></div></div>)}</div>
            <button type="button" className={styles.primary} onClick={phase === "ready" || phase === "finished" ? () => start() : publish}>{phase === "ready" ? "Start challenge" : phase === "finished" ? "Replay challenge" : "Publish demo"} <span>↗</span></button>
            <small className={styles.disclaimer}>Match all requirements for 1,000 points + a time bonus. Game scores are not actual SEO or performance audits.</small>
          </aside>
        </div>
        {phase === "finished" && <div className={styles.results} role="status"><div><span className={styles.eyebrow}>✦ CHALLENGE COMPLETE</span><h3>{scores.total === 100 ? "Pixel-perfect delivery!" : scores.total >= 70 ? "Nice work, developer!" : "Every build is a step forward."}</h3><p>{scores.total}/100 build score · {score} points · best {best} points. {scores.total === 100 ? "Perfect brief match! Your remaining time earned bonus points." : "Try again to match the requested sections, order, palette and launch checks."}</p></div><div className={styles.resultActions}><button type="button" onClick={() => start()}>↻ Replay</button><button type="button" className={styles.primary} onClick={() => start((level+1)%briefs.length)}>Next client ↗</button></div></div>}
        <div className={styles.gameFoot}><span>01 / PICK A CLIENT</span><span>02 / BUILD & DESIGN</span><span>03 / PUBLISH & SCORE</span><span>BEST SCORES SAVED LOCALLY</span></div>
        <span className={styles.srOnly} aria-live="polite">{notice}</span>
      </div>
      <div className={styles.after}><div><strong>Enjoyed building your demo?</strong><p>Imagine what our developers can build for your business.</p></div><Link href="/contact?service=web-development">Let's build your website <span>↗</span></Link></div>
    </div>
  </section>;
}
