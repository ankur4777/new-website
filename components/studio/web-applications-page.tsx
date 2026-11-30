"use client";

import Link from "next/link";
import ProductLab from "./product-lab";
import WebApplicationsHero from "./web-applications-hero";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft, Layers3, Code2, Globe2, ShieldCheck, Search, Gauge, Check, PanelTop, BarChart3, Users, Database, Zap, Lock, Workflow, Cloud, Settings, Bell, Plus, Smartphone } from "lucide-react";
import styles from "./web-applications-page.module.css";

const foundations=[
  {icon:ShieldCheck,title:"Security by design",copy:"Authentication, role-based permissions and sensible data handling planned around your application."},
  {icon:Database,title:"Structured data",copy:"Data models and database choices designed around your workflows and reporting needs."},
  {icon:Zap,title:"Performance & scale",copy:"Considered loading states, caching and architecture to support expected usage and future growth."},
  {icon:Workflow,title:"Connected systems",copy:"REST APIs, webhooks and third-party integrations based on available interfaces and agreed scope."},
  {icon:Smartphone,title:"Responsive experiences",copy:"Useful interfaces across desktop, tablet and phone, with accessible navigation and feedback."},
  {icon:Settings,title:"Maintainable code",copy:"Clear structure, documented decisions and a handover that helps your team plan the next release."},
];
const layers=[
  {icon:PanelTop,title:"Interface",tag:"01 / EXPERIENCE",copy:"Responsive screens, accessible controls and meaningful user journeys.",items:["React","Next.js","TypeScript"]},
  {icon:Lock,title:"Application",tag:"02 / BUSINESS LOGIC",copy:"Validation, roles, permissions and workflows that connect the interface to data.",items:["Laravel","Node.js","Python"]},
  {icon:Database,title:"Data",tag:"03 / PERSISTENCE",copy:"Structured storage, relationships and access rules based on the product requirements.",items:["PostgreSQL","MySQL","Redis"]},
  {icon:Cloud,title:"Infrastructure",tag:"04 / DELIVERY",copy:"Deployment, environment configuration, monitoring and scoped integrations.",items:["REST APIs","Cloud hosting","Webhooks"]},
];
const stack = [
  { name: "React", logo: "/icons/web-development/react.svg", type: "Frontend" },
  { name: "Next.js", logo: "/icons/web-development/nextdotjs.svg", type: "Framework" },
  { name: "JavaScript", logo: "/icons/web-development/javascript.svg", type: "Language" },
  { name: "TypeScript", logo: "/icons/web-applications/typescript.svg", type: "Language" },
  { name: "PHP", logo: "/icons/web-applications/php.svg", type: "Backend" },
  { name: "Laravel", logo: "/icons/web-development/laravel.svg", type: "Backend" },
  { name: "Python", logo: "/icons/web-applications/python.svg", type: "Backend" },
  { name: "Node.js", logo: "/icons/web-applications/nodejs.svg", type: "Runtime" },
  { name: "PostgreSQL", logo: "/icons/web-applications/postgresql.svg", type: "Database" },
  { name: "MySQL", logo: "/icons/web-applications/mysql.svg", type: "Database" },
  { name: "MongoDB", logo: "/icons/web-applications/mongodb.svg", type: "Database" },
  { name: "REST APIs", logo: null, type: "Integration" },
];
const stages=[
  {name:"Map the problem",copy:"Identify users, business rules and the most valuable workflows.",outcome:"A prioritised product brief"},
  {name:"Prototype the journey",copy:"Design screens and test the proposed flow before building.",outcome:"An approved product direction"},
  {name:"Build in iterations",copy:"Implement the agreed features in manageable increments.",outcome:"Working features for review"},
  {name:"Test and evolve",copy:"Check key journeys, prepare launch and plan the next release.",outcome:"A product ready for its next chapter"},
];
const faqs=[
  ["Can you start with an MVP?","Yes. We can define a focused first release that tests the most important workflows and leaves room for future development."],
  ["Can you integrate existing systems?","We review the available APIs, data formats and permissions, then plan the integration around those constraints."],
  ["Do you build role-based portals?","Yes. User roles, permissions and portal journeys can be designed around your organisation and its users."],
  ["Can an application grow after launch?","We plan the architecture and scope around expected usage and future priorities. Additional features, scaling work and support can be agreed as the product evolves."],
  ["How long will development take?","It depends on the workflows, design, integrations and release requirements. We agree the scope and estimate after discussing your idea."],
];

export default function WebApplicationsPage(){
  const [layer,setLayer]=useState(0);
  const [stage,setStage]=useState(0);
  const activeLayer=layers[layer];
  return <div className={styles.page}>
    <WebApplicationsHero />
    <div className={styles.strip}><div className={styles.container}>{[{icon:Layers3,text:"SaaS platforms"},{icon:BarChart3,text:"Dashboards"},{icon:Users,text:"Customer portals"},{icon:Workflow,text:"Custom workflows"}].map(item=><span key={item.text}><item.icon size={20}/>{item.text}</span>)}</div></div>
    <ProductLab />
    <section className={styles.architecture}><div className={styles.container}><div className={styles.heading}><div><span className={styles.eyebrow}><i/> UNDER THE HOOD</span><h2>Connected by design.<br/><em>Built in layers.</em></h2></div><p>Every layer has a role. Select a part of the application to see how the pieces fit together.</p></div><div className={styles.archGrid}><div className={styles.layerList} role="group" aria-label="Architecture layers">{layers.map((item,i)=><button type="button" key={item.title} aria-pressed={i===layer} onClick={()=>setLayer(i)}><span><item.icon size={23}/></span><div><small>{item.tag}</small><strong>{item.title}</strong></div><ArrowRight size={17}/></button>)}</div><div className={styles.layerDetail} key={layer}><div className={styles.layerArt} aria-hidden="true">{layers.map((item,i)=><div className={styles.layerPlate} key={item.title} data-active={i===layer} style={{"--offset":i*35+"px"} as CSSProperties}><item.icon size={29}/><span>{item.title.toUpperCase()}</span></div>)}</div><div className={styles.layerCopy}><span className={styles.eyebrow}>{activeLayer.tag}</span><h3>{activeLayer.title}</h3><p>{activeLayer.copy}</p><div>{activeLayer.items.map(item=><span key={item}>{item}</span>)}</div></div></div></div></div></section>
    <section className={styles.capabilities}><div className={styles.container}><div className={styles.heading}><div><span className={styles.eyebrow}>THE FOUNDATIONS</span><h2>More than a dashboard.<br/><em>A dependable product.</em></h2></div><p>Consider the experience, data and systems together from the first release.</p></div><div className={styles.bento}>{foundations.map((item,i)=><article key={item.title}><div><span><item.icon size={27}/></span><small>0{i+1}</small></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></div></section>
    <section className={styles.tech}><div className={styles.container}><div className={styles.heading}><div><span className={styles.eyebrow}>TOOLS FOR THE JOB</span><h2>Technology that<br/><em>fits your product.</em></h2></div><p>Example technologies we can plan around your requirements, not a one-size-fits-all stack.</p></div><div className={styles.techGrid}>{stack.map(item=><article key={item.name}><span className={styles.techIcon}>{item.logo?<img src={item.logo} alt="" width={32} height={32}/>:<Workflow size={30} aria-hidden="true"/>}</span><strong>{item.name}</strong><small>{item.type}</small></article>)}</div></div></section>
    <section className={styles.process}><div className={styles.container}><div className={styles.heading}><div><span className={styles.eyebrow}><i/> FROM IDEA TO PRODUCT</span><h2>Small steps.<br/><em>Real progress.</em></h2></div><p>Explore the four stages of an application project. You have room to review the work as it develops.</p></div><div className={styles.roadmap}><div className={styles.roadSteps}>{stages.map((item,i)=><button type="button" key={item.name} aria-pressed={stage===i} onClick={()=>setStage(i)}><span>{i<stage?<Check size={17}/>:"0"+(i+1)}</span><strong>{item.name}</strong></button>)}</div><div className={styles.roadDetail} key={stage}><div><small>STAGE 0{stage+1} / 04</small><h3>{stages[stage].name}</h3><p>{stages[stage].copy}</p></div><div className={styles.outcome}><Check size={23}/><div><small>STAGE OUTCOME</small><strong>{stages[stage].outcome}</strong></div></div></div><div className={styles.roadNav}><span>Stage {stage+1} of 4</span><div><button type="button" disabled={stage===0} onClick={()=>setStage(stage-1)} aria-label="Previous stage"><ArrowLeft size={17}/></button>{stage<3?<button type="button" onClick={()=>setStage(stage+1)}>Next stage <ArrowRight size={17}/></button>:<Link href="/contact?service=web-applications">Start a project <ArrowUpRight size={17}/></Link>}</div></div></div></div></section>
    <section className={styles.concept}><div className={styles.container}><div className={styles.conceptVisual}><div className={styles.conceptOrbit}><i/><i/><i/></div><span>ORBIT / PRODUCT CONCEPT</span><strong>Complexity.<br/>Made clear.</strong><small>PRODUCT DESIGN · APPLICATION EXPERIENCE</small></div><div><span className={styles.eyebrow}>EXPLORE THE POSSIBILITIES</span><h2>A product with<br/><em>a point of view.</em></h2><p>Discover Orbit, an illustrative product concept that brings interface design and connected workflows together.</p><Link className={styles.primary} href="/work/orbit">Explore Orbit <ArrowUpRight size={18}/></Link></div></div></section>
    <section className={styles.faq}><div className={styles.container}><div><span className={styles.eyebrow}>BEFORE WE BUILD</span><h2>A little more<br/><em>clarity.</em></h2></div><div>{faqs.map(([q,a])=><details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div></div></section>
    <section className={styles.cta}><div className={styles.container}><span className={styles.eyebrow}>YOUR NEXT PRODUCT STARTS HERE</span><h2>Let's make it<br/><em>work beautifully.</em></h2><p>Tell us about the people, processes and ideas behind your application.</p><Link className={styles.primary} href="/contact?service=web-applications">Start the conversation <ArrowUpRight size={19}/></Link></div></section>
  </div>;
}
