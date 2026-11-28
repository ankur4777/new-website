"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import { MONTHS, START_CASH, STEP, channels, industries, events, upgrades, freshRun, budgetLimit, buyUpgrade, launch, type Run } from "@/lib/marketing-tycoon";
import styles from "./marketing-tycoon.module.css";

const money=(value:number)=> (value<0?"−":"")+"₹"+Math.abs(value).toLocaleString("en-IN");
const number=(value:number)=>value.toLocaleString("en-IN");
const blank=()=>channels.map(()=>0);
const key=(industry:number)=>"studio-marketing-tycoon-v1-"+industry;
function readBest(industry:number){try{const v=localStorage.getItem(key(industry));if(v===null)return null;const n=Number(v);return Number.isFinite(n)?n:null;}catch{return null;}}
type Logo={name:string;logo:string};

export default function MarketingTycoon({logos}:{logos:Logo[]}){
  const [run,setRun]=useState<Run>(()=>freshRun());
  const [phase,setPhase]=useState<"ready"|"playing"|"finished">("ready");
  const [allocation,setAllocation]=useState<number[]>(blank);
  const [best,setBest]=useState<number|null>(null);
  const [notice,setNotice]=useState("");
  const business=industries[run.industry];
  const event=events[run.event];
  const budget=budgetLimit(run);
  const spend=allocation.reduce((a,b)=>a+b,0);
  const remaining=budget-spend;
  const last=run.history[run.history.length-1];
  const running=phase==="playing";
  const progress=Math.min(100,Math.max(0,run.profit/business.target*100));
  const revenueMax=Math.max(1,...run.history.map(r=>r.revenue));
  const potential=launch(run,allocation,1);
  const forecast=running&&potential!==run?potential.history[potential.history.length-1]:undefined;
  useEffect(()=>setBest(readBest(run.industry)),[run.industry]);
  useEffect(()=>{
    if(phase!=="finished")return;
    const previous=readBest(run.industry);
    const record=previous===null?run.profit:Math.max(previous,run.profit);
    setBest(record);
    try{localStorage.setItem(key(run.industry),String(record));}catch{}
  },[phase,run.industry,run.profit]);
  function choose(index:number){if(running)return;setRun(freshRun(index));setAllocation(blank());setPhase("ready");setNotice("");}
  function start(){setRun(freshRun(run.industry));setAllocation(blank());setPhase("playing");setNotice("Your business is open. Allocate your first campaign budget.");}
  function adjust(index:number,value:number){
    if(!running)return;
    setAllocation(old=>{
      const other=old.reduce((n,v,i)=>n+(i===index?0:v),0);
      const next=Math.max(0,Math.min(budget-other,Math.floor(value/STEP)*STEP));
      return old.map((v,i)=>i===index?next:v);
    });
  }
  function upgrade(index:number){
    if(!running||run.cash-spend<upgrades[index].cost)return;
    const next=buyUpgrade(run,index);
    if(next===run)return;
    // Preserve the allocation after purchases, including the per-month cap.
    if(spend>budgetLimit(next))return;
    setRun(next);setNotice(upgrades[index].name+" unlocked for all remaining months.");
  }
  function launchMonth(){
    if(!running)return;
    const nextEvent=1+Math.floor(Math.random()*(events.length-1));
    const next=launch(run,allocation,nextEvent);
    if(next===run)return;
    const result=next.history[next.history.length-1];
    setRun(next);setAllocation(blank());
    setNotice("Month "+result.month+" complete: "+number(result.sales)+" sales and "+money(result.profit)+" campaign profit.");
    if(next.month>MONTHS)setPhase("finished");
  }
  return <section id="marketing-tycoon" className={styles.section} aria-labelledby="tycoon-title">
    <div className={styles.container}>
      <header className={styles.heading}><div><span className={styles.eyebrow}>✦ INTERACTIVE GROWTH LAB / 02</span><h2 id="tycoon-title">Start small.<br/><em>Think like a tycoon.</em></h2></div><p>Can you turn ₹10,000 into a thriving business? Make real-world-inspired marketing decisions, grow your brand and see your results across six simulated months.</p></header>
      <div className={styles.game}>
        <div className={styles.topbar}>
          <div className={styles.brand}><span>↗</span><div><strong>MARKETING <b>TYCOON</b></strong><small>THE GROWTH STRATEGY GAME</small></div></div>
          <div className={styles.stat}><small>MONTH</small><strong>0{Math.min(run.month,MONTHS)}<i>/06</i></strong></div>
          <div className={styles.stat}><small>VIRTUAL CASH</small><strong>{money(run.cash)}</strong></div>
          <div className={styles.stat}><small>NET PROFIT</small><strong data-negative={run.profit<0}>{money(run.profit)}</strong></div>
          <div className={styles.stat}><small>PERSONAL BEST</small><strong>{best===null?"—":money(best)}</strong></div>
        </div>
        <div className={styles.months} aria-label="Game progress">{Array.from({length:MONTHS},(_,i)=><span key={i} data-state={i+1<run.month?"done":i+1===run.month?"current":"future"}>{i+1<run.month?"✓":"0"+(i+1)}<small>MONTH {i+1}</small></span>)}</div>
        <div className={styles.industries} aria-label="Choose your business">{industries.map((item,i)=><button type="button" key={item.name} disabled={running} aria-pressed={run.industry===i} onClick={()=>choose(i)}><span style={{background:item.color}}>{item.icon}</span><div><small>BUSINESS 0{i+1}</small><strong>{item.name}</strong></div></button>)}</div>
        <div className={styles.workspace}>
          <aside className={styles.strategy}>
            <div className={styles.panelTitle}><span>01</span><strong>Campaign strategy</strong></div>
            <div className={styles.budget}><div><small>AVAILABLE THIS MONTH</small><strong>{money(remaining)}</strong></div><span>{money(spend)} allocated</span><div className={styles.budgetMeter}><i style={{width:(budget?spend/budget*100:0)+"%"}}/></div></div>
            <div className={styles.channels}>{channels.map((channel,i)=>{
              const logo=logos.find(item=>item.name===channel.logo);
              const max=Math.max(0,allocation[i]+remaining);
              return <div className={styles.channel} key={channel.name}><div className={styles.channelHead}><span className={styles.channelIcon} style={{color:channel.color}}>{logo?<img src={logo.logo} alt="" width={21} height={21}/>:channel.icon}</span><div><strong>{channel.name}</strong><small>{channel.detail} · {business.fit[i]>=1.2?"Strong fit":business.fit[i]<1?"Lower fit":"Good fit"}</small></div><b>{money(allocation[i])}</b></div><div className={styles.allocation}><button type="button" aria-label={"Decrease "+channel.name+" budget"} disabled={!running||allocation[i]===0} onClick={()=>adjust(i,allocation[i]-STEP)}>−</button><input type="range" min={0} max={Math.max(STEP,max)} step={STEP} value={allocation[i]} disabled={!running||max===0} onChange={e=>adjust(i,Number(e.target.value))} aria-label={channel.name+" budget"}/><button type="button" aria-label={"Increase "+channel.name+" budget"} disabled={!running||remaining<STEP} onClick={()=>adjust(i,allocation[i]+STEP)}>+</button></div></div>;
            })}</div>
            <button type="button" className={styles.clear} disabled={!running||!spend} onClick={()=>setAllocation(blank())}>↺ Clear allocations</button>
          </aside>
          <div className={styles.center}>
            <div className={styles.panelTitle}><span>02</span><strong>Your business</strong><small>SIMULATION</small></div>
            <div className={styles.business} style={{"--shop-color":business.color} as CSSProperties}>
              <div className={styles.shopCopy}><span>YOUR VIRTUAL BRAND</span><strong>{business.brand}</strong><small>{business.name} · {money(business.value)} average order</small><div className={styles.shopLevel}>✦ {run.profit>=business.target?"TYCOON":run.sales>=100?"GROWING BRAND":run.sales>=25?"LOCAL FAVORITE":"STARTUP"}</div></div>
              <div className={styles.shopArt} aria-hidden="true"><svg viewBox="0 0 240 145"><ellipse cx="120" cy="128" rx="105" ry="12" fill="#182a2566"/><path d="M50 55H190V124H50Z" fill="#fff5db"/><path d="M50 55H190L207 75H33Z" fill="#f5c66f"/>{[36,70,104,138,172].map((x,i)=><path key={x} d={"M"+x+" 75h32v10q-16 14-32 0Z"} fill={i%2?"#f6efdb":"#47624c"}/>)}<rect x="96" y="88" width="48" height="36" rx="2" fill="#3c6154"/><path d="M119 88v36" stroke="#c9e8d7"/><rect x="58" y="91" width="29" height="23" rx="2" fill="#7daaa0"/><rect x="153" y="91" width="29" height="23" rx="2" fill="#7daaa0"/><rect x="74" y="25" width="92" height="28" rx="5" fill="#233b32"/><text x="120" y="45" fontSize="17" fontWeight="bold" textAnchor="middle" fill="#d9fa8a">{business.icon} SHOP</text><path d="M24 124v-15m192 15v-15" stroke="#594b38" strokeWidth="5"/><circle cx="24" cy="102" r="13" fill="#7ca966"/><circle cx="216" cy="102" r="13" fill="#7ca966"/></svg>{run.sales>0&&<div className={styles.customers}>{Array.from({length:Math.min(8,Math.ceil(run.sales/12))},(_,i)=><i key={i} style={{animationDelay:i*.12+"s"}}>●</i>)}</div>}</div>
            </div>
            <div className={styles.market}><span>⚡ MONTHLY MARKET EVENT</span><strong>{event.title}</strong><p>{event.desc}</p></div>
            <div className={styles.kpis}>{[{label:"Total revenue",value:money(run.revenue)},{label:"Customers",value:number(run.sales)},{label:"Leads",value:number(run.leads)},{label:"Campaign ROAS",value:run.spent?(run.revenue/run.spent).toFixed(2)+"×":"—"}].map(item=><div key={item.label}><small>{item.label}</small><strong>{item.value}</strong></div>)}</div>
            <div className={styles.chart}><div><strong>Revenue growth</strong><small>6 MONTHS / ₹</small></div><div className={styles.bars}>{Array.from({length:MONTHS},(_,i)=>{const result=run.history[i];return <div key={i}><div className={styles.barTrack}><i style={{height:(result?Math.max(3,result.revenue/revenueMax*100):0)+"%"}} title={result?money(result.revenue):"Not launched"}/></div><small>M{i+1}</small></div>;})}</div><p>{last?"Last month: "+money(last.revenue)+" revenue · "+money(last.profit)+" campaign profit":"Launch your first campaign to see growth."}</p></div>
            <div className={styles.goal}><div><span>TYCOON TARGET · NET PROFIT</span><b>{Math.round(progress)}%</b></div><div className={styles.goalMeter}><i style={{width:progress+"%"}}/></div><small>{money(run.profit)} / {money(business.target)}</small></div>
            {phase==="ready"&&<div className={styles.overlay}><div><span>MISSION / GROW YOUR BRAND</span><strong>Ready to build<br/>your empire?</strong><p>Choose a business above. Start with {money(START_CASH)} and reinvest profits across six months.</p><button type="button" className={styles.primary} onClick={start}>▶ START BUSINESS</button><small>NO REAL MONEY · PLAY AT YOUR OWN PACE</small></div></div>}
            {phase==="finished"&&<div className={styles.overlay}><div><span>{run.profit>=business.target?"✦ TYCOON ACHIEVED":"CAMPAIGN COMPLETE"}</span><strong>{run.profit>=business.target?"You built an empire.":"Your next move awaits."}</strong><p>{money(run.profit)} net profit · {number(run.sales)} customers · {money(run.revenue)} revenue. {run.profit>=business.target?"You hit the target!":"Try a different channel mix to reach your target."}</p><button type="button" className={styles.primary} onClick={start}>↻ PLAY AGAIN</button><small>PERSONAL BEST {money(Math.max(best??run.profit,run.profit))}</small></div></div>}
          </div>
          <aside className={styles.control}>
            <div className={styles.panelTitle}><span>03</span><strong>Growth upgrades</strong></div>
            <p>Invest in permanent improvements.</p>
            <div className={styles.upgrades}>{upgrades.map((item,i)=><button type="button" key={item.name} disabled={!running||run.upgrades[i]||run.cash-spend<item.cost||spend>Math.floor(Math.min(run.cash-item.cost,20000)/STEP)*STEP} onClick={()=>upgrade(i)}><span>{item.icon}</span><div><strong>{item.name}</strong><small>{item.detail}</small><b>{run.upgrades[i]?"✓ UNLOCKED":money(item.cost)}</b></div></button>)}</div>
            <div className={styles.panelTitle}><span>04</span><strong>Campaign forecast</strong></div>
            <div className={styles.forecast}>{[{label:"Expected leads",value:forecast?number(forecast.leads):"—"},{label:"Expected sales",value:forecast?number(forecast.sales):"—"},{label:"Revenue",value:forecast?money(forecast.revenue):"—"},{label:"Campaign profit",value:forecast?money(forecast.profit):"—"}].map(item=><div key={item.label}><span>{item.label}</span><strong>{item.value}</strong></div>)}</div>
            <button type="button" className={styles.primary} disabled={!running} onClick={launchMonth}>{spend?"LAUNCH CAMPAIGN":"SKIP MONTH"} <span>↗</span></button>
            <small className={styles.tip}>Use the market event, business fit and upgrades to improve your results. Unspent cash carries forward.</small>
            <div className={styles.assets}><span>SEO equity <b>{run.seo.toFixed(1)}</b></span><span>Email audience <b>{number(run.subscribers)}</b></span></div>
          </aside>
        </div>
        <div className={styles.gameFoot}><span aria-live="polite">{notice||"01 / CHOOSE A BUSINESS · 02 / ALLOCATE · 03 / LAUNCH"}</span><span>SIMULATED RESULTS ONLY</span></div>
      </div>
      <div className={styles.after}><div><strong>Ready to grow for real?</strong><p>We help businesses create, measure and improve real marketing campaigns.</p></div><Link href="/contact?service=digital-marketing">Let's grow your brand ↗</Link></div>
      <p className={styles.disclaimer}>Educational game with fictional figures, simplified channel effects and simulated ROAS. Not an advertising forecast or guarantee. No accounts, real payments or ad-platform connections.</p>
    </div>
  </section>;
}
