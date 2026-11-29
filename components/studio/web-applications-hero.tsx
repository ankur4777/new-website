"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, Check, Layers3, PanelTop, Workflow, Users } from "lucide-react";
import styles from "./web-applications-hero.module.css";

const stages = ["To do", "In progress", "Done"] as const;
type Task = { id: string; title: string; area: string; owner: string; stage: number };
const initialTasks: Task[] = [
  { id:"OP-104", title:"Customer onboarding", area:"Customer portal", owner:"AM", stage:0 },
  { id:"OP-105", title:"Monthly report", area:"Analytics", owner:"SK", stage:0 },
  { id:"OP-102", title:"Review new requests", area:"Operations", owner:"JR", stage:1 },
  { id:"OP-103", title:"Connect payment API", area:"Integration", owner:"AM", stage:1 },
  { id:"OP-101", title:"Set up team access", area:"Permissions", owner:"SK", stage:2 },
];
const initial = () => initialTasks.map(task=>({...task}));

export default function WebApplicationsHero(){
  const [tasks,setTasks]=useState(initial);
  const [selectedId,setSelectedId]=useState("OP-102");
  const [view,setView]=useState<"board"|"list">("board");
  const [notice,setNotice]=useState("");
  const task=tasks.find(item=>item.id===selectedId)!;
  const completed=tasks.filter(item=>item.stage===2).length;
  function advance(){
    if(task.stage===2)return;
    setTasks(old=>old.map(item=>item.id===selectedId?{...item,stage:Math.min(2,item.stage+1)}:item));
    setNotice(task.title+" moved to "+stages[task.stage+1]+".");
  }
  function reset(){setTasks(initial());setSelectedId("OP-102");setNotice("Demo workspace reset.");}
  function choose(id:string){setSelectedId(id);setNotice("");}
  return <section className={styles.hero} aria-labelledby="web-app-hero-title">
    <div className={styles.container}>
      <div className={styles.topLine}><Link href="/services" className={styles.back}>← All expertise</Link><span>03 / WEB APPLICATIONS</span></div>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <span className={styles.kicker}><i/> CUSTOM WEB APPLICATIONS</span>
          <h1 id="web-app-hero-title">The tools your<br className={styles.desktopBreak}/> business <em>runs on.</em></h1>
          <p>From a first SaaS release to a fully connected business platform, we build web applications that make everyday work simpler.</p>
          <div className={styles.actions}><Link className={styles.primary} href="/contact?service=web-applications">Build your application <ArrowUpRight size={19}/></Link><a href="#application-explorer" className={styles.secondary}>Explore what we build <ArrowRight size={16}/></a></div>
          <div className={styles.scope}><span><Layers3 size={17}/> SaaS products</span><span><PanelTop size={17}/> Business dashboards</span><span><Users size={17}/> Customer portals</span></div>
        </div>
        <div className={styles.showcase}>
          <div className={styles.demoCaption}><span><i/> INTERACTIVE PRODUCT PREVIEW</span><span>01 / WORKFLOW MANAGEMENT</span></div>
          <div className={styles.workspace}>
            <header className={styles.windowBar}><div><i/><i/><i/></div><span>workspace / operations</span><small>DEMO</small></header>
            <div className={styles.app}>
              <div className={styles.appHeader}><div className={styles.identity}><span><Workflow size={21}/></span><div><strong>Assembly</strong><small>Operations workspace</small></div></div><div className={styles.avatars} aria-label="Three sample team members"><span>AM</span><span>JR</span><span>SK</span></div></div>
              <div className={styles.appTitle}><div><span>WORKSPACE / PROJECTS</span><h2>Team workflow</h2><p>Manage the work that keeps your business moving.</p></div><div className={styles.completion}><b>{completed}/{tasks.length}</b><small>completed</small><div><i style={{width:completed/tasks.length*100+"%"}}/></div></div></div>
              <div className={styles.toolbar}><div className={styles.views} role="group" aria-label="Workspace view"><button type="button" aria-pressed={view==="board"} onClick={()=>setView("board")}>Board</button><button type="button" aria-pressed={view==="list"} onClick={()=>setView("list")}>List</button></div><button className={styles.reset} type="button" onClick={reset}>↺ Reset demo</button></div>
              {view==="board"?<div className={styles.board}>{stages.map((name,index)=><div className={styles.column} key={name}><div className={styles.columnTitle}><i data-stage={index}/><strong>{name}</strong><span>{tasks.filter(item=>item.stage===index).length}</span></div><div className={styles.cards}>{tasks.filter(item=>item.stage===index).map(item=><button className={styles.task} type="button" key={item.id} aria-pressed={selectedId===item.id} onClick={()=>choose(item.id)}><small>{item.id}</small><strong>{item.title}</strong><div><span>{item.area}</span><b>{item.owner}</b></div></button>)}{!tasks.some(item=>item.stage===index)&&<div className={styles.empty}>No tasks</div>}</div></div>)}</div>:<div className={styles.list}>{tasks.map(item=><button key={item.id} type="button" aria-pressed={selectedId===item.id} onClick={()=>choose(item.id)}><span><small>{item.id}</small><strong>{item.title}</strong></span><span className={styles.listStatus}><i data-stage={item.stage}/>{stages[item.stage]}</span><b>{item.owner}</b></button>)}</div>}
              <div className={styles.inspector}><div><small>SELECTED TASK · {task.id}</small><strong>{task.title}</strong><span><i data-stage={task.stage}/>{stages[task.stage]}</span></div><button type="button" disabled={task.stage===2} onClick={advance}>{task.stage===2?<><Check size={15}/> Completed</>:<>Move to {stages[task.stage+1]} <ArrowRight size={15}/></>}</button></div>
            </div>
            <footer className={styles.windowFoot}><span><i/> {notice||"Select a task and move it through the workflow."}</span><span>SAMPLE DATA</span></footer>
          </div>
          <div className={styles.underDemo}><span>Real interactions. A simulated workspace.</span><span>TRY IT YOURSELF ↑</span></div>
          <span className={styles.srOnly} aria-live="polite">{notice}</span>
        </div>
      </div>
    </div>
  </section>;
}
