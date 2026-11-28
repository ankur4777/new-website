"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Search, Layers3, Code2, Globe2 } from "lucide-react";
import styles from "./development-roadmap.module.css";

const stages = [
  {
    label: "Discovery", title: "Discover & define", icon: Search, color: "#cbb5ff", duration: "01 / THE BRIEF",
    copy: "We understand your audience, content, priorities and the features your website needs.",
    detail: "Before we write a line of code, we turn your ideas into a clear direction for the website.",
    deliverables: ["Business goals & audience", "Website structure & features", "Agreed project scope"],
    output: "A clear project brief",
  },
  {
    label: "Design", title: "Design & refine", icon: Layers3, color: "#f4b7d2", duration: "02 / THE EXPERIENCE",
    copy: "We shape the page structure and visual direction, then refine it with your feedback.",
    detail: "See your website take shape with visual concepts, responsive layouts and a design direction you can review.",
    deliverables: ["Wireframes & page layouts", "Visual design direction", "Feedback & refinements"],
    output: "An approved design direction",
  },
  {
    label: "Development", title: "Develop & test", icon: Code2, color: "#a0ddd9", duration: "03 / THE BUILD",
    copy: "We build the approved experience and check key pages, devices and interactions.",
    detail: "The approved design becomes a working website, with integrations and checks matched to the agreed scope.",
    deliverables: ["Frontend & backend development", "Responsive & interaction checks", "Scoped integrations"],
    output: "A website ready for review",
  },
  {
    label: "Delivery", title: "Launch & hand over", icon: Globe2, color: "#d5ef9c", duration: "04 / THE LAUNCH",
    copy: "We prepare your website for launch and walk you through the agreed editing tools.",
    detail: "We prepare the final build for deployment, review the launch checklist and show your team how to use the agreed tools.",
    deliverables: ["Launch readiness checks", "Deployment & handover", "Editing guidance where included"],
    output: "Your website, ready to go",
  },
] as const;

function StageVisual({ index }: { index: number }) {
  return <div className={styles.art} data-stage={index} aria-hidden="true">
    <div className={styles.artGrid}/>
    <div className={styles.orbitRing}/><div className={styles.orbitRing2}/>
    {index===0 ? <div className={styles.discoveryArt}>
      <div className={styles.artWindow}><div className={styles.windowBar}><i/><i/><i/><span>PROJECT BRIEF</span></div>
        <div className={styles.briefHeading}><Search size={27}/><div><strong>Understand the why.</strong><span>Research & discovery</span></div></div>
        {["Audience","Business goals","Website requirements"].map((item,i)=><div className={styles.briefRow} key={item} style={{"--delay":i*90+"ms"} as CSSProperties}><Check size={15}/><span>{item}</span><i/></div>)}
      </div><div className={styles.floatTag}><span>✦</span> STRATEGY FIRST</div>
    </div> : index===1 ? <div className={styles.designArt}>
      <div className={styles.artWindow}><div className={styles.windowBar}><i/><i/><i/><span>DESIGN SYSTEM</span></div><div className={styles.designCanvas}><div className={styles.miniNav}><b>studio.</b><span>Work　About</span></div><div className={styles.miniHero}><div><small>NEW EXPERIENCE</small><strong>Made to<br/>stand out.</strong><i/></div><div className={styles.designShape}/></div><div className={styles.miniCards}><i/><i/><i/></div></div></div>
      <div className={styles.palette}>{["#f4b7d2","#cbb5ff","#ebdec4","#343141"].map(color=><i key={color} style={{background:color}}/>)}</div>
      <div className={styles.floatTag}><span>✦</span> DESIGN IN PROGRESS</div>
    </div> : index===2 ? <div className={styles.codeArt}>
      <div className={styles.artWindow}><div className={styles.windowBar}><i/><i/><i/><span>WEBSITE.TSX</span></div><div className={styles.editorCode}>
        {["<Website>","  <ResponsiveLayout />","  <InteractiveSections />","  <AccessibleNavigation />","  <TestSuite />","</Website>"].map((line,i)=><div key={line} style={{"--delay":i*70+"ms"} as CSSProperties}><span>{i+1}</span><code>{line}</code></div>)}
      </div><div className={styles.testStatus}><Check size={14}/> Responsive checks passed</div></div>
      <div className={styles.device}><div/><i/><i/><i/></div><div className={styles.floatTag}><span>✓</span> BUILD & TEST</div>
    </div> : <div className={styles.launchArt}>
      <div className={styles.launchGlobe}><svg viewBox="0 0 180 180" fill="none"><circle cx="90" cy="90" r="68"/><ellipse cx="90" cy="90" rx="32" ry="68"/><path d="M22 90h136M31 58h118M31 122h118M90 22v136"/></svg><span><Check size={29}/></span></div>
      <div className={styles.launchStatus}><span><i/> LAUNCH READY</span><strong>Your next chapter.</strong><small>Deployment · Handover · Guidance</small></div>
      <div className={styles.floatTag}><span>↗</span> READY TO GO</div>
    </div>}
    <div className={styles.artFooter}><span>ILLUSTRATIVE PROJECT VIEW</span><span>0{index+1} — 04</span></div>
  </div>;
}

export default function DevelopmentRoadmap() {
  const [active,setActive]=useState(0);
  const stage=stages[active];
  const select=(index:number)=>setActive(Math.min(stages.length-1,Math.max(0,index)));
  return <section className={styles.section} id="development-roadmap" aria-labelledby="roadmap-title">
    <div className={styles.container}>
      <header className={styles.heading}>
        <div><span className={styles.eyebrow}><i/> FROM THE FIRST CONVERSATION</span><h2 id="roadmap-title">Clear steps.<br/><em>A shared direction.</em></h2></div>
        <p>You’re part of the process, with space to review the work before it moves forward. Explore each stage to see what happens next.</p>
      </header>
      <div className={styles.journey}>
        <div className={styles.journeyHeader}><span>YOUR WEBSITE JOURNEY</span><strong>0{active+1} <small>/ 04 STAGES</small></strong><span className={styles.interactionHint}>SELECT A MILESTONE ↘</span></div>
        <div className={styles.steps} role="group" aria-label="Explore the development stages" style={{"--progress":active/3*100+"%"} as CSSProperties}>
          <div className={styles.track} aria-hidden="true"><i/></div>
          {stages.map((item,index)=><button type="button" key={item.label} aria-pressed={active===index} aria-controls="roadmap-detail" onClick={()=>select(index)} className={styles.step} data-past={index<active} style={{"--stage-color":item.color} as CSSProperties}>
            <span className={styles.marker}><item.icon size={23} strokeWidth={1.7}/>{index<active&&<i><Check size={10}/></i>}</span>
            <span className={styles.stepNumber}>0{index+1} / {item.label.toUpperCase()}</span>
            <strong>{item.title}</strong>
            <span className={styles.stepCopy}>{item.copy}</span>
            <span className={styles.stepExplore}>{active===index?"Exploring now":"Explore stage"} <ArrowRight size={13}/></span>
          </button>)}
        </div>
        <div className={styles.detail} id="roadmap-detail" style={{"--stage-color":stage.color} as CSSProperties}>
          <div className={styles.detailCopy} key={stage.label}>
            <span className={styles.detailLabel}><stage.icon size={17}/>{stage.duration}</span>
            <h3>{stage.title}</h3><p>{stage.detail}</p>
            <span className={styles.deliverableLabel}>WHAT WE WORK ON</span>
            <ul>{stage.deliverables.map((item,index)=><li key={item} style={{"--delay":index*70+"ms"} as CSSProperties}><Check size={15}/>{item}</li>)}</ul>
            <div className={styles.output}><span>STAGE OUTCOME</span><strong>{stage.output}</strong></div>
          </div>
          <StageVisual key={active} index={active}/>
        </div>
        <div className={styles.navigation}><span aria-live="polite">Stage {active+1} of 4 — {stage.label}</span><div className={styles.navigationButtons}><button type="button" disabled={active===0} onClick={()=>select(active-1)} aria-label="Previous stage"><ArrowLeft size={18}/></button>{active===3?<Link href="/contact?service=web-development" className={styles.next}>Start your project <ArrowUpRight size={17}/></Link>:<button type="button" className={styles.next} onClick={()=>select(active+1)}>Next stage <ArrowRight size={17}/></button>}</div></div>
      </div>
    </div>
  </section>;
}
