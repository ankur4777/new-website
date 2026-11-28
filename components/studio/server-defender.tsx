"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import styles from "./server-defender.module.css";

type Kind = "bot" | "crawler" | "ddos";
type Phase = "ready" | "playing" | "paused" | "finished";
type Mode = "standard" | "expert";
type Tool = "cache" | "shield" | "cdn";
type Threat = { id: number; lane: number; kind: Kind; progress: number };
const kinds = {
  bot: { label: "Bot", icon: "✳", speed: .23, damage: 7, points: 50 },
  crawler: { label: "Crawler", icon: "◇", speed: .18, damage: 11, points: 80 },
  ddos: { label: "DDoS", icon: "ϟ", speed: .15, damage: 18, points: 130 },
};
const DURATION = 45;
const names = ["Web", "API", "Database", "Assets"];
const bestKey = (mode: Mode) => "studio-server-defender-v1-" + mode;
type Game = {
  phase: Phase; mode: Mode; elapsed: number; health: number; score: number; blocked: number; breaches: number;
  combo: number; bestCombo: number; threats: Threat[]; cooldowns: number[];
  cache: number; shield: number; cdn: number; cacheCd: number; shieldCd: number; spawn: number; nextId: number;
  flashes: number[]; message: string; logs: string[];
};
function fresh(mode: Mode = "standard"): Game {
  return { phase:"ready", mode, elapsed:0, health:100, score:0, blocked:0, breaches:0,
    combo:0,bestCombo:0,threats:[],cooldowns:[0,0,0,0],cache:0,shield:0,cdn:3,cacheCd:0,shieldCd:0,
    spawn:.45,nextId:1,flashes:[0,0,0,0],message:"Network standing by.",logs:["All nodes online","Awaiting incoming traffic"] };
}
function total(g: Game) { return g.score + (g.phase === "finished" && g.health > 0 ? Math.round(g.health*8) : 0); }
function log(g: Game, message: string) { g.message = message; g.logs = [message,...g.logs].slice(0,4); }
function readBest(mode: Mode) {
  try { const n = Number(localStorage.getItem(bestKey(mode))); return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0; } catch { return 0; }
}
function snapshot(g: Game): Game {
  return { ...g, threats:g.threats.map(t=>({...t})),cooldowns:[...g.cooldowns],flashes:[...g.flashes],logs:[...g.logs] };
}
function reward(g: Game, threats: Threat[]) {
  for (const t of threats) {
    g.combo++; g.bestCombo = Math.max(g.bestCombo,g.combo); g.blocked++;
    g.score += Math.round(kinds[t.kind].points * (1 + Math.min(4,Math.floor((g.combo-1)/4))*.25));
    g.flashes[t.lane] = .35;
  }
}
function tick(g: Game, dt: number) {
  if (g.phase !== "playing") return;
  g.elapsed = Math.min(DURATION,g.elapsed+dt);
  g.cooldowns = g.cooldowns.map(c=>Math.max(0,c-dt));
  g.flashes = g.flashes.map(c=>Math.max(0,c-dt));
  g.cache=Math.max(0,g.cache-dt); g.shield=Math.max(0,g.shield-dt);
  g.cacheCd=Math.max(0,g.cacheCd-dt); g.shieldCd=Math.max(0,g.shieldCd-dt);
  g.spawn -= dt;
  if (g.spawn <= 0 && g.elapsed < DURATION-1) {
    const wave = Math.min(5,1+Math.floor(g.elapsed/9));
    const pool: Kind[] = wave < 2 ? ["bot","bot","crawler"] : wave < 4 ? ["bot","crawler","bot","ddos"] : ["bot","crawler","ddos","ddos"];
    const kind = pool[Math.floor(Math.random()*pool.length)];
    const lane = Math.floor(Math.random()*4);
    g.threats.push({id:g.nextId++,lane,kind,progress:0});
    g.spawn = Math.max(.43,1.16 - (wave-1)*.16 - (g.mode==="expert"?.18:0));
  }
  const survivors: Threat[] = [];
  for (const t of g.threats) {
    t.progress += kinds[t.kind].speed * dt * (g.mode==="expert"?1.22:1) * (g.cache>0?.48:1);
    if (t.progress >= 1) {
      const damage = Math.max(1,Math.round(kinds[t.kind].damage*(g.shield>0?.35:1)));
      g.health=Math.max(0,g.health-damage);g.breaches++;g.combo=0;
      log(g,names[t.lane]+" breach · −"+damage+" health");
    } else survivors.push(t);
  }
  g.threats=survivors;
  if (g.health<=0 || g.elapsed>=DURATION) {
    g.phase="finished";
    log(g,g.health>0?"Mission complete. Server online.":"Server overloaded. Try again.");
  }
}

export default function ServerDefender() {
  const engine=useRef<Game>(fresh());
  const [view,setView]=useState<Game>(()=>fresh());
  const [best,setBest]=useState(0);
  const board=useRef<HTMLDivElement>(null);
  const publish=()=>setView(snapshot(engine.current));
  const mode=view.mode;
  const phase=view.phase;
  useEffect(()=>{setBest(readBest(mode));},[mode]);
  useEffect(()=>{
    if (phase!=="playing") return;
    let frame=0, previous=performance.now(), last=0;
    const run=(now:number)=>{
      const g=engine.current;
      if(g.phase!=="playing") return;
      const dt=Math.min(.08,Math.max(0,(now-previous)/1000));previous=now;
      tick(g,dt);
      if(now-last>=33||g.phase!=="playing"){setView(snapshot(g));last=now;}
      if(g.phase==="playing")frame=requestAnimationFrame(run);
    };
    frame=requestAnimationFrame(run);
    return()=>cancelAnimationFrame(frame);
  },[phase]);
  useEffect(()=>{
    if(phase!=="finished") return;
    const next=Math.max(readBest(mode),total(view));setBest(next);
    try{localStorage.setItem(bestKey(mode),String(next));}catch{}
  },[phase,mode,view]);
  useEffect(()=>{
    const pause=()=>{if(engine.current.phase==="playing"){engine.current.phase="paused";setView(snapshot(engine.current));}};
    const hidden=()=>{if(document.hidden)pause();};
    window.addEventListener("blur",pause);document.addEventListener("visibilitychange",hidden);
    return()=>{window.removeEventListener("blur",pause);document.removeEventListener("visibilitychange",hidden);};
  },[]);
  function selectMode(m:Mode){if(engine.current.phase==="playing"||engine.current.phase==="paused")return;engine.current=fresh(m);publish();}
  function start(){const g=fresh(engine.current.mode);g.phase="playing";log(g,"Firewall armed · wave 01 inbound");engine.current=g;publish();board.current?.focus({preventScroll:true});}
  function togglePause(){const g=engine.current;if(g.phase==="playing")g.phase="paused";else if(g.phase==="paused")g.phase="playing";else return;publish();board.current?.focus({preventScroll:true});}
  function firewall(lane:number){
    const g=engine.current;if(g.phase!=="playing"||g.cooldowns[lane]>0)return;
    const target=g.threats.filter(t=>t.lane===lane).sort((a,b)=>b.progress-a.progress)[0];
    if(!target){log(g,names[lane]+" · no threat to intercept");publish();return;}
    g.threats=g.threats.filter(t=>t.id!==target.id);g.cooldowns[lane]=.8;
    reward(g,[target]);log(g,names[lane]+" firewall blocked "+kinds[target.kind].label);publish();
  }
  function activate(tool:Tool){
    const g=engine.current;if(g.phase!=="playing")return;
    if(tool==="cache"&&g.cacheCd===0){g.cache=5;g.cacheCd=13;log(g,"Cache boost · traffic slowed for 5s");}
    else if(tool==="shield"&&g.shieldCd===0){g.shield=5;g.shieldCd=15;log(g,"Load balancer · damage reduced for 5s");}
    else if(tool==="cdn"&&g.cdn>0&&g.threats.length){g.cdn--;const count=g.threats.length;reward(g,g.threats);g.threats=[];log(g,"CDN burst · "+count+" threats cleared");}
    else return;
    publish();
  }
  function keyboard(e:KeyboardEvent<HTMLDivElement>){
    if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
    if((e.target as HTMLElement).closest("button")&&(e.key===" "||e.key==="Enter"))return;
    const key=e.key.toLowerCase();
    if(["1","2","3","4","q","w","e","p","escape"].includes(key))e.preventDefault();else return;
    if(key==="p"||key==="escape")togglePause();
    else if(key==="q")activate("cache");else if(key==="w")activate("shield");else if(key==="e")activate("cdn");else firewall(Number(key)-1);
  }
  const wave=Math.min(5,1+Math.floor(view.elapsed/9));
  const left=Math.max(0,Math.ceil(DURATION-view.elapsed));
  const running=phase==="playing";
  const load=Math.min(100,12+view.threats.reduce((n,t)=>n+(t.kind==="ddos"?18:t.kind==="crawler"?10:6),0));
  const demo:Threat[]=[{id:-1,lane:0,kind:"bot",progress:.28},{id:-2,lane:1,kind:"ddos",progress:.58},{id:-3,lane:2,kind:"crawler",progress:.42},{id:-4,lane:3,kind:"bot",progress:.75}];
  const threats=phase==="ready"?demo:view.threats;
  return <section id="server-defender" className={styles.section} aria-labelledby="defender-title">
    <div className={styles.container}>
      <header className={styles.heading}><div><span className={styles.eyebrow}>● INTERACTIVE WEB LAB / 01</span><h2 id="defender-title">Build it. Secure it.<br/><em>Keep it online.</em></h2></div><p>Take command of a simulated website infrastructure. Stop incoming threats, deploy defensive upgrades and survive five waves in 45 seconds.</p></header>
      <div className={styles.game} ref={board} tabIndex={0} onKeyDown={keyboard} aria-label="Server Defender game">
        <div className={styles.topbar}>
          <div className={styles.brand}><span>⬡</span><div><strong>SERVER <b>DEFENDER</b></strong><small>NETWORK OPERATIONS / ARCADE</small></div></div>
          <div className={styles.stat}><small>WAVE</small><strong>0{wave}<i>/05</i></strong></div>
          <div className={styles.stat}><small>POINTS</small><strong>{String(total(view)).padStart(4,"0")}</strong></div>
          <div className={styles.stat}><small>BEST</small><strong>{String(best).padStart(4,"0")}</strong></div>
          <div className={styles.stat} data-urgent={left<=10}><small>TIME LEFT</small><strong>00:{String(left).padStart(2,"0")}</strong></div>
          <button type="button" className={styles.pause} disabled={phase!=="playing"&&phase!=="paused"} onClick={togglePause} aria-label={phase==="paused"?"Resume":"Pause"}>{phase==="paused"?"▶":"Ⅱ"}</button>
        </div>
        <div className={styles.waveProgress} role="progressbar" aria-label="Mission progress" aria-valuemin={0} aria-valuemax={45} aria-valuenow={Math.floor(view.elapsed)}><i style={{width:view.elapsed/DURATION*100+"%"}}/></div>
        <div className={styles.telemetry}>
          <div><span>SERVER HEALTH <b>{view.health}%</b></span><div className={styles.meter}><i data-low={view.health<35} style={{width:view.health+"%"}}/></div></div>
          <div><span>TRAFFIC LOAD <b>{load}%</b></span><div className={styles.meter}><i data-load="true" style={{width:load+"%"}}/></div></div>
          <div className={styles.combo}><span>THREATS BLOCKED <b>{view.blocked}</b></span><span>COMBO <b>×{view.combo}</b></span></div>
        </div>
        <div className={styles.arena}>
          <div className={styles.arenaHeader}><span>◉ LIVE NETWORK MAP</span><span data-status={view.health>0}>{view.health>0?"● SYSTEM ONLINE":"● SYSTEM OFFLINE"}</span></div>
          <div className={styles.map}>
            <div className={styles.mapLabels}><span>INCOMING TRAFFIC</span><span>FIREWALL</span><span>SERVER STACK</span></div>
            {names.map((name,lane)=><div className={styles.lane} key={name} data-flash={view.flashes[lane]>0}>
              <div className={styles.track}><span className={styles.entry}>0{lane+1}</span><div className={styles.path}/><div className={styles.packets}>{threats.filter(t=>t.lane===lane).map(t=><div key={t.id} className={styles.packet} data-kind={t.kind} style={{left:(t.progress*100)+"%"}} title={kinds[t.kind].label}><b>{kinds[t.kind].icon}</b><small>{kinds[t.kind].label}</small></div>)}</div></div>
              <button type="button" className={styles.firewall} data-flash={view.flashes[lane]>0} disabled={!running||view.cooldowns[lane]>0} onClick={()=>firewall(lane)} aria-label={"Firewall "+name+" ("+(lane+1)+")"}><span>⬡</span><small>{view.cooldowns[lane]>0?"RECHARGE":"BLOCK"}</small><kbd>{lane+1}</kbd></button>
              <div className={styles.node}><div className={styles.rack}><i/><i/><i/></div><span>{name}<small>NODE 0{lane+1}</small></span></div>
            </div>)}
          </div>
          <div className={styles.arenaFooter}><span>INCOMING: <b>{running?view.threats.length:0}</b> PACKETS</span><span>{view.cache>0?"CACHE ACTIVE":view.shield>0?"SHIELD ACTIVE":"DEFENCE NETWORK"}</span></div>
          {phase!=="playing"&&<div className={styles.overlay}><div className={styles.modal}>
            <span className={styles.modalTag}>{phase==="ready"?"MISSION / 01":phase==="paused"?"MISSION PAUSED":view.health>0?"MISSION COMPLETE":"MISSION FAILED"}</span>
            <div className={styles.shieldIcon}>⬡<i>✓</i></div>
            <h3>{phase==="ready"?<>DEFEND THE<br/><em>NETWORK.</em></>:phase==="paused"?"TAKE A BREATHER.":view.health>0?"SERVER ONLINE.":"SERVER OVERLOADED."}</h3>
            <p>{phase==="ready"?"Intercept malicious packets before they reach the servers. Use power-ups wisely.":phase==="paused"?"Your progress is safe. Resume when you are ready.":total(view)+" points · "+view.blocked+" blocked · "+view.health+"% health · best combo ×"+view.bestCombo}</p>
            {phase!=="paused"&&<div className={styles.modes}><button type="button" aria-pressed={mode==="standard"} onClick={()=>selectMode("standard")}>STANDARD</button><button type="button" aria-pressed={mode==="expert"} onClick={()=>selectMode("expert")}>EXPERT</button></div>}
            <button type="button" className={styles.primary} onClick={phase==="paused"?togglePause:start}>{phase==="ready"?"▶ START DEFENCE":phase==="paused"?"▶ RESUME MISSION":"↻ PLAY AGAIN"}</button>
            <small>{phase==="ready"?"45 SECONDS · 5 WAVES · 4 NODES":phase==="finished"?"Beat your personal best":"PRESS P TO RESUME"}</small>
          </div></div>}
        </div>
        <div className={styles.tools} aria-label="Defence power-ups">
          <button type="button" disabled={!running||view.cacheCd>0} onClick={()=>activate("cache")}><span className={styles.toolIcon}>ϟ</span><div><strong>Cache Boost</strong><small>{view.cache>0?"Active "+Math.ceil(view.cache)+"s":view.cacheCd>0?"Recharge "+Math.ceil(view.cacheCd)+"s":"Slow traffic · 5s"}</small></div><kbd>Q</kbd></button>
          <button type="button" disabled={!running||view.shieldCd>0} onClick={()=>activate("shield")}><span className={styles.toolIcon}>⬡</span><div><strong>Load Balancer</strong><small>{view.shield>0?"Active "+Math.ceil(view.shield)+"s":view.shieldCd>0?"Recharge "+Math.ceil(view.shieldCd)+"s":"Reduce damage · 5s"}</small></div><kbd>W</kbd></button>
          <button type="button" disabled={!running||view.cdn===0||view.threats.length===0} onClick={()=>activate("cdn")}><span className={styles.toolIcon}>◎</span><div><strong>CDN Burst</strong><small>Clear threats · {view.cdn} left</small></div><kbd>E</kbd></button>
        </div>
        <div className={styles.systemLog}><span>EVENT LOG</span><strong>{view.message}</strong><div>{view.logs.slice(1,3).join(" · ")}</div></div>
        <div className={styles.footer}><div className={styles.legend}>{Object.entries(kinds).map(([kind,item])=><span key={kind} data-kind={kind}><b>{item.icon}</b> {item.label}</span>)}</div><span>KEYS 1–4: BLOCK · Q/W/E: POWER-UPS · P: PAUSE</span></div>
      </div>
      <div className={styles.explainer}><div><strong>Real concepts. Simulated gameplay.</strong><p>Firewalls filter traffic, caching reduces origin load, CDNs distribute delivery, and load balancers spread requests. The game simplifies these roles into arcade abilities.</p></div><Link href="/contact?service=web-development">Build a resilient website ↗</Link></div>
    </div>
  </section>;
}
