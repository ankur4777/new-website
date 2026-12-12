"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  Activity, AppWindow, Bell, Blocks, Check, CheckCheck, CircleCheck,
  Code2, Database, FileCheck2, GitBranch, Layers3, LifeBuoy,
  LockKeyhole, Network, Pause, Play, Plus, RefreshCw, Rocket,
  Search, Settings2, ShieldCheck, Target, Users, Workflow, Wrench,
} from "lucide-react";
import styles from "./software-development-page.module.css";

const lifecycle = [
  { title: "Planning", short: "Plan", icon: Target, question: "Start with the right problem.", copy: "We explore how your business operates, who will use the software and what a useful first release should achieve.", deliverables: ["Business goals and success criteria", "Initial scope and priorities", "Risks, constraints and release direction"], outcome: "A shared project direction", artifact: "PROJECT BRIEF", note: "What should this software make easier?" },
  { title: "Requirements", short: "Define", icon: Search, question: "Make the essentials clear.", copy: "Turn conversations into specific workflows, business rules and acceptance criteria, so everyone knows what we are building.", deliverables: ["User journeys and business rules", "Feature backlog and acceptance criteria", "Integration and data requirements"], outcome: "An agreed set of requirements", artifact: "REQUIREMENTS MAP", note: "Who needs to do what, and why?" },
  { title: "Design", short: "Design", icon: Layers3, question: "See the system before we build.", copy: "Map the architecture, data and user experience together. Prototypes help us review important decisions early.", deliverables: ["Screen flows and interface prototypes", "Architecture and database design", "Permissions and integration approach"], outcome: "A reviewed design and technical plan", artifact: "SYSTEM BLUEPRINT", note: "How do all the pieces fit together?" },
  { title: "Development", short: "Build", icon: Code2, question: "Bring the blueprint to life.", copy: "Build in manageable iterations with regular demonstrations, so feedback can shape the product while it takes form.", deliverables: ["Working features in reviewable increments", "Connected interfaces and business logic", "Code reviews and implementation notes"], outcome: "Working software for review", artifact: "WORKING INCREMENT", note: "Build. Demonstrate. Refine." },
  { title: "Testing", short: "Test", icon: FileCheck2, question: "Check more than the happy path.", copy: "Validate key workflows, edge cases, permissions and integrations against the agreed requirements, then resolve the findings.", deliverables: ["Functional and integration checks", "Relevant security and performance checks", "User acceptance review and fixes"], outcome: "A release reviewed against its criteria", artifact: "VALIDATION REPORT", note: "Does it work for the people using it?" },
  { title: "Deployment", short: "Launch", icon: Rocket, question: "Make the move with a plan.", copy: "Prepare the target environment, data migration and release steps. Agree checks and a rollback approach before rollout.", deliverables: ["Environment and release configuration", "Migration and rollback planning", "Launch checks and handover guidance"], outcome: "A coordinated production rollout", artifact: "RELEASE CHECKLIST", note: "Ready for the real world." },
  { title: "Maintenance", short: "Evolve", icon: LifeBuoy, question: "Keep the software moving forward.", copy: "Use real feedback to guide improvements. Maintenance, updates and ongoing support are scoped around your system and team.", deliverables: ["Agreed support and maintenance scope", "Issue review and dependency updates", "A prioritised improvement backlog"], outcome: "A practical plan for the next release", artifact: "EVOLUTION BACKLOG", note: "Learn from use. Plan the next iteration." },
];
const faqs = [
  ["Can we start with a smaller first release?", "Yes. We can prioritise the most valuable workflows for an initial release, then plan further features around feedback and your business priorities."],
  ["Can you work with our existing software?", "Yes. We begin with a review of the code, dependencies, data and current workflows. That helps us propose improvements and a realistic migration approach."],
  ["Can the software connect to tools we already use?", "We review the available APIs, permissions and data formats first. Integrations are then planned around those interfaces and the agreed project scope."],
  ["Who owns the finished software?", "Ownership, licensing, third-party components and handover expectations are documented in the project agreement before development begins."],
  ["What happens after launch?", "We can agree maintenance and support around your software, hosting environment and team. New features and improvements can be prioritised as the product evolves."],
];


const services = [
  { icon: AppWindow, title: "Your business. One connected workspace.", name: "Custom business software", copy: "Bring scattered processes into a system that fits your people, roles and everyday work.", examples: "Operations tools · CRM systems · Team portals", visual: "workspace" },
  { icon: Workflow, title: "Give repetitive work a better workflow.", name: "Process automation", copy: "Connect requests, reviews and routine tasks, so your team can focus on the decisions that matter.", examples: "Approvals · Notifications · Scheduled tasks", visual: "automation" },
  { icon: Network, title: "Make your tools work together.", name: "APIs & integrations", copy: "Move information between your existing tools through carefully planned APIs and integrations.", examples: "Connected platforms · Data sync · Webhooks", visual: "integrations" },
  { icon: Wrench, title: "Move forward without starting over.", name: "Software modernisation", copy: "Review what you have, improve what matters and plan a practical path from legacy code to a healthier system.", examples: "System audits · Refactoring · Data migration", visual: "modernisation" },
];
const technologies = [
  { name: "React", category: "Interface", logo: "/icons/web-development/react.svg" },
  { name: "Next.js", category: "Interface", logo: "/icons/web-development/nextdotjs.svg" },
  { name: "TypeScript", category: "Interface", logo: "/icons/web-applications/typescript.svg" },
  { name: "PHP", category: "Application", logo: "/icons/web-applications/php.svg" },
  { name: "Laravel", category: "Application", logo: "/icons/web-development/laravel.svg" },
  { name: "Python", category: "Application", logo: "/icons/web-applications/python.svg" },
  { name: "Node.js", category: "Application", logo: "/icons/web-applications/nodejs.svg" },
  { name: "PostgreSQL", category: "Database", logo: "/icons/web-applications/postgresql.svg" },
  { name: "MySQL", category: "Database", logo: "/icons/web-applications/mysql.svg" },
  { name: "MongoDB", category: "Database", logo: "/icons/web-applications/mongodb.svg" },
];
const requests = ["New team access", "Purchase request", "Content approval"];

function useMotionPreference() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!media.matches && document.documentElement.dataset.motion !== "off");
    update();
    media.addEventListener("change", update);
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    return () => { media.removeEventListener("change", update); observer.disconnect(); };
  }, []);
  return allowed;
}

function useLifecycleCycle(motionAllowed: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => setPlaying(motionAllowed), [motionAllowed]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    const onVisibility = () => setVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);
  const running = motionAllowed && playing && visible && inView;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % lifecycle.length), 6500);
    return () => window.clearInterval(timer);
  }, [running]);
  return { ref, index, playing, running, select(next: number) { setIndex((next + lifecycle.length) % lifecycle.length); setPlaying(false); }, toggle() { setPlaying(current => !current); } };
}

function OperationsDemo({ motionAllowed }: { motionAllowed: boolean }) {
  const [approved, setApproved] = useState(0);
  const [tab, setTab] = useState("Requests");
  const [animate, setAnimate] = useState(true);
  const [feedback, setFeedback] = useState("");
  function approve() {
    if (approved === requests.length) {
      setApproved(0);
      setFeedback("Demo reset. Three requests are ready for review.");
    } else {
      setFeedback(`${requests[approved]} approved in this demo. ${requests.length - approved - 1} requests remaining.`);
      setApproved(current => current + 1);
    }
  }
  return <div className={styles.heroVisual} data-animate={animate && motionAllowed}>
    <div className={styles.visualHalo} aria-hidden="true" />
    <svg className={styles.connections} viewBox="0 0 600 570" fill="none" aria-hidden="true"><path d="M20 170H140Q180 170 180 130V35H500M90 540V450Q90 420 130 420H540V150H590" /><path className={styles.signal} d="M20 170H140Q180 170 180 130V35H500M90 540V450Q90 420 130 420H540V150H590" /></svg>
    <div className={styles.integrationBadge}><Network size={20} /><span>Your tools. Connected.</span></div>
    <div className={styles.applicationStack}>
      <div className={styles.dataPlate} aria-hidden="true"><Database size={17} /><span>STRUCTURED DATA</span><span>● ● ●</span></div>
      <div className={styles.logicPlate} aria-hidden="true"><Workflow size={17} /><span>YOUR BUSINESS LOGIC</span><Blocks size={17} /></div>
      <div className={styles.demoWindow}>
        <div className={styles.demoBar}><span><Blocks size={20} /> orbit<span className={styles.productDot}>.</span></span><span>EXAMPLE WORKSPACE</span><span className={styles.avatar}>A</span></div>
        <div className={styles.demoBody}>
          <div className={styles.demoTitle}><div><span>LET’S MAKE WORK FLOW</span><h3>Team workspace</h3></div><Bell size={19} /></div>
          <div className={styles.demoTabs} role="group" aria-label="Example workspace view">{["Requests", "Activity"].map(item => <button type="button" key={item} aria-pressed={tab === item} onClick={() => setTab(item)}>{item}</button>)}<span>Interactive preview</span></div>
          <div className={styles.demoRequests}>
            {tab === "Requests" ? requests.map((request, index) => <div className={styles.requestRow} key={request} data-approved={index < approved}><span>{index < approved ? <Check size={18} /> : <FileCheck2 size={18} />}</span><div><strong>{request}</strong><small>{index < approved ? "Approved in demo" : "Ready for your review"}</small></div><span className={styles.requestState}>{index < approved ? "Done" : "Pending"}</span></div>) : <div className={styles.activityList}><span><Activity size={18} /> Workspace activity</span>{approved === 0 ? <p>No approvals yet. Try approving a request to see this workflow in action.</p> : requests.slice(0, approved).map(request => <p key={request}><CircleCheck size={16} />{request} approved</p>)}</div>}
          </div>
          <div className={styles.demoAction}><span><strong>{approved}</strong> / 3 approved</span><button type="button" onClick={approve}>{approved === 3 ? <RefreshCw size={15} /> : <Check size={15} />}{approved === 3 ? "Reset demo" : "Approve next request"}</button></div>
          <div className={styles.demoProgress} aria-hidden="true"><span style={{ width: `${approved / 3 * 100}%` }} /></div>
        </div>
      </div>
    </div>
    <div className={styles.qualityBadge}><ShieldCheck size={22} /><div><strong>Designed around people.</strong><span>Connected at every layer.</span></div></div>
    <div className={styles.visualFoot}><p>This is a sample workflow. Give it a try.</p>{motionAllowed && <button type="button" onClick={() => setAnimate(current => !current)} aria-label={animate ? "Pause hero animation" : "Play hero animation"}>{animate ? <Pause size={15} /> : <Play size={15} />}<span>{animate ? "Pause motion" : "Play motion"}</span></button>}</div>
    <span className={styles.srOnly} role="status">{feedback}</span>
  </div>;
}

function ServiceArt({ type }: { type: string }) {
  return <div className={styles.serviceArt} data-art={type} aria-hidden="true">
    {type === "workspace" && <><span><AppWindow size={21} /></span><div className={styles.miniWorkspace}><i /><i /><i /><i /></div></>}
    {type === "automation" && <><span><FileCheck2 size={19} /></span><i /><span><Settings2 size={21} /></span><i /><span><Check size={21} /></span></>}
    {type === "integrations" && <><span><Database size={20} /></span><i /><span><Network size={26} /></span><i /><span><AppWindow size={21} /></span></>}
    {type === "modernisation" && <><div className={styles.oldSystem}><i /><i /><i /></div><span className={styles.upgrade}><RefreshCw size={20} /></span><div className={styles.newSystem}><i /><i /><i /></div></>}
  </div>;
}

function StageArtifact({ index }: { index: number }) {
  return <div className={styles.artifactPreview} key={index}>
    <div className={styles.artifactHeader}><span><Blocks size={18} /> PROJECT SPACE</span><span>SDLC / {lifecycle[index].title}</span></div>
    {index === 0 && <div className={styles.briefArt}><span className={styles.artLabel}>THE PROJECT BRIEF</span><strong>A clearer direction.</strong><p>What are we solving?</p><div><Target size={18} /><span>Goals & priorities</span><Check size={16} /></div><div><Users size={18} /><span>People & processes</span><Check size={16} /></div><div><Layers3 size={18} /><span>A focused first release</span><Check size={16} /></div></div>}
    {index === 1 && <div className={styles.requirementsArt}><span className={styles.artLabel}>THE REQUIREMENTS MAP</span><strong>Clarity before code.</strong>{["Users can submit a request", "Managers can review it", "Teams can track progress"].map(text => <div key={text}><CircleCheck size={18} /><span>{text}</span></div>)}<span className={styles.artChip}>Agreed acceptance criteria</span></div>}
    {index === 2 && <div className={styles.designArt}><span className={styles.artLabel}>THE SYSTEM BLUEPRINT</span><div className={styles.wireframe}><aside><i /><i /><i /></aside><div><span /><div><i /><i /><i /></div><p /><p /><p /></div></div><div className={styles.designLayers}><span>Experience</span><span>Logic</span><span>Data</span></div></div>}
    {index === 3 && <div className={styles.codeArt}><span className={styles.artLabel}>THE WORKING INCREMENT</span><pre><code><span>function</span> buildYourNextIdea() &#123;{"\n"}  <span>return</span> &#123;{"\n"}    people: <i>"at the centre"</i>,{"\n"}    workflow: <i>"connected"</i>,{"\n"}    readyFor: <i>"your feedback"</i>{"\n"}  &#125;;{"\n"}&#125;</code></pre><div><GitBranch size={17} /> Build · Review · Refine</div></div>}
    {index === 4 && <div className={styles.testingArt}><div className={styles.testSeal}><ShieldCheck size={38} /></div><span className={styles.artLabel}>THE VALIDATION REPORT</span><strong>Test the details.</strong><div>{["Core workflows", "Permissions", "Integrations", "User acceptance"].map(text => <span key={text}><CircleCheck size={16} />{text}</span>)}</div></div>}
    {index === 5 && <div className={styles.deploymentArt}><span className={styles.artLabel}>THE RELEASE PLAN</span><strong>A considered launch.</strong><div><span><Code2 size={25} />Build</span><i /><span><ShieldCheck size={25} />Review</span><i /><span><Rocket size={25} />Release</span></div><p>Environment checks. Migration plan. Handover.</p></div>}
    {index === 6 && <div className={styles.maintenanceArt}><span className={styles.artLabel}>THE EVOLUTION BACKLOG</span><strong>Better with every iteration.</strong>{[{ icon: LifeBuoy, text: "Review real feedback" }, { icon: Wrench, text: "Maintain & update" }, { icon: Plus, text: "Plan the next improvement" }].map(item => <div key={item.text}><item.icon size={19} /><span>{item.text}</span></div>)}</div>}
    <div className={styles.artifactFooter}><FileCheck2 size={17} /><span>{lifecycle[index].outcome}</span></div>
  </div>;
}

function LifecycleExplorer({ motionAllowed }: { motionAllowed: boolean }) {
  const cycle = useLifecycleCycle(motionAllowed);
  const current = lifecycle[cycle.index];
  const rail = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const track = rail.current, button = buttons.current[cycle.index];
    if (track && button) track.scrollTo({ left: button.offsetLeft - (track.clientWidth - button.clientWidth) / 2, behavior: motionAllowed ? "smooth" : "instant" });
  }, [cycle.index, motionAllowed]);
  return <div ref={cycle.ref} className={styles.lifecycleExplorer} data-stage={cycle.index} data-playing={cycle.playing} data-running={cycle.running}>
    <div className={styles.stageRail} ref={rail} role="group" aria-label="Software development life cycle stages">
      {lifecycle.map((step, index) => <button ref={el => { buttons.current[index] = el; }} type="button" key={step.title} aria-pressed={index === cycle.index} aria-controls="software-stage-detail" onClick={() => cycle.select(index)} onKeyDown={event => {
        let next: number | undefined;
        if (event.key === "ArrowRight") next = (index + 1) % lifecycle.length;
        if (event.key === "ArrowLeft") next = (index + lifecycle.length - 1) % lifecycle.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = lifecycle.length - 1;
        if (next !== undefined) { event.preventDefault(); cycle.select(next); buttons.current[next]?.focus({ preventScroll: true }); }
      }}><span><step.icon size={25} /></span><strong>{step.title}</strong><i aria-hidden="true"><b key={`${cycle.index}-${cycle.playing}-${cycle.running}`} /></i></button>)}
    </div>
    <div className={styles.lifecycleTools}><span>Choose a stage to explore <span className={styles.swipeHint}>· Swipe for more</span></span>{motionAllowed ? <button type="button" onClick={cycle.toggle} aria-label={cycle.playing ? "Pause SDLC animation" : "Play SDLC animation"}>{cycle.playing ? <Pause size={15} /> : <Play size={15} />}{cycle.playing ? "Pause walkthrough" : "Play walkthrough"}</button> : <span>Explore at your own pace</span>}</div>
    <div className={styles.stageDetail} id="software-stage-detail" role="region" aria-label="Selected SDLC stage">
      <div className={styles.stageCopy} key={cycle.index}><span className={styles.eyebrow}>{current.title} <span>/ {cycle.index + 1} of 7</span></span><h3>{current.question}</h3><p>{current.copy}</p><ul>{current.deliverables.map(item => <li key={item}><Check size={17} />{item}</li>)}</ul><div className={styles.stageNavigation}><button type="button" onClick={() => cycle.select(cycle.index - 1)}>Previous stage</button><button type="button" onClick={() => cycle.select(cycle.index + 1)}>Next stage</button></div></div>
      <div className={styles.stageVisual}><StageArtifact index={cycle.index} /></div>
    </div>
    <p className={styles.feedbackNote}><GitBranch size={19} />A cycle, not a finish line. Feedback from every release helps shape the next one.</p>
  </div>;
}

const solutionExamples = [
  { name: "Operations & ERP", icon: Blocks, headline: "Bring everyday operations into one workspace.", description: "Connect stock, requests and reporting in a system that reflects how your teams actually work.", steps: ["Inventory & requests", "Business rules", "Reporting"], outcome: "A clearer view of daily operations" },
  { name: "Customer management", icon: Users, headline: "Make every customer relationship easier to manage.", description: "Bring enquiries, follow-ups and shared customer information into a practical team workflow.", steps: ["New enquiry", "Team assignment", "Follow-up"], outcome: "A consistent customer journey" },
  { name: "Workflow automation", icon: Workflow, headline: "Let routine work follow a reliable path.", description: "Use agreed business rules to route requests, notify the right people and keep a record of decisions.", steps: ["Request", "Approval rules", "Notification"], outcome: "Less manual coordination" },
  { name: "Connected systems", icon: Network, headline: "Connect the tools you already depend on.", description: "Plan integrations with clear data ownership, validation and recovery for unexpected failures.", steps: ["Source system", "Validated API", "Destination"], outcome: "More consistent information across tools" },
];
function SolutionExplorer() {
  const [selected, setSelected] = useState(0);
  const item = solutionExamples[selected];
  return <section className={styles.solutionSection}><div className={styles.container}>
    <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>SOFTWARE IN THE REAL WORLD</span><h2>What could work<br/><span>better for you?</span></h2></div><p>Explore the kinds of business problems a custom system can help solve. Each example is illustrative, not a claim about past client work.</p></div>
    <div className={styles.solutionGrid}><div className={styles.solutionChoices} role="group" aria-label="Choose a software solution">{solutionExamples.map(({name,icon:Icon},i)=><button key={name} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)}><Icon size={22}/><span>{name}</span><span>↗</span></button>)}</div>
    <article className={styles.solutionDetail}><div key={selected} className={styles.solutionContent}><span className={styles.eyebrow}>SAMPLE SYSTEM / 0{selected+1}</span><h3>{item.headline}</h3><p>{item.description}</p><div className={styles.solutionFlow}>{item.steps.map((step,i)=><div key={step}><span>0{i+1}</span><strong>{step}</strong></div>)}</div><div className={styles.solutionOutcome}><Check size={20}/><span><small>GOAL</small>{item.outcome}</span></div></div><Link href="/contact?service=software-development" className={styles.primary}>Discuss your own system</Link></article></div>
  </div></section>;
}
export default function SoftwareDevelopmentPage() {
  const motionAllowed = useMotionPreference();
  const [category, setCategory] = useState("All tools");
  const filteredTools = technologies.filter(item => category === "All tools" || item.category === category);
  return <div className={styles.page} data-motion={motionAllowed ? "on" : "off"}>
    <section className={styles.hero}><div className={styles.container}>
      <Link href="/services" className={styles.back}>All expertise / Software development</Link>
      <div className={styles.heroGrid}><div className={styles.heroCopy}><span className={styles.eyebrow}>CUSTOM SOFTWARE DEVELOPMENT</span><h1>Software that<br />works <span>your way.</span></h1><p>Your processes are unique. Your software should be too. We build connected systems that simplify work and turn ambitious ideas into everyday tools.</p><div className={styles.heroActions}><Link href="/contact?service=software-development" className={styles.primary}>Let’s build something useful</Link><a href="#software-lifecycle" className={styles.secondary}>See how we build</a></div><div className={styles.heroPromise}><span><Check size={16} /> Built around your business</span><span><Check size={16} /> Made to evolve</span></div></div><OperationsDemo motionAllowed={motionAllowed} /></div>
      <div className={styles.heroBottom}><span>FROM EVERYDAY FRICTION TO BETTER SOFTWARE</span><div><span>Custom platforms</span><span>Automation</span><span>Integrations</span></div></div>
    </div></section>
    <section className={styles.services}><div className={styles.container}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>WHAT WE BUILD</span><h2>Less friction.<br /><span>More possibility.</span></h2></div><p>For the workflows that spreadsheets can’t quite handle, and the ideas that off-the-shelf tools can’t quite fit.</p></div><div className={styles.serviceGrid}>{services.map(item => <article key={item.name}><div className={styles.serviceName}><item.icon size={21} /><span>{item.name}</span></div><ServiceArt type={item.visual} /><h3>{item.title}</h3><p>{item.copy}</p><span className={styles.serviceExamples}>{item.examples}</span></article>)}</div><div className={styles.serviceFoot}><p>Have a process that could work better?</p><Link href="/contact?service=software-development">Let’s map it out</Link></div></div></section>
    <SolutionExplorer />
    <section className={styles.lifecycle} id="software-lifecycle"><div className={styles.container}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>THE SOFTWARE DEVELOPMENT LIFE CYCLE</span><h2>From “what if”<br />to <span>what’s next.</span></h2></div><p>A clear process, with room to learn. Follow the seven stages that take your software from the first conversation to its next release.</p></div><LifecycleExplorer motionAllowed={motionAllowed} /></div></section>
    <section className={styles.principles}><div className={styles.container}><div className={styles.principlesIntro}><span className={styles.eyebrow}>BEYOND THE FEATURES</span><h2>Good software.<br /><span>Thought through.</span></h2><Link href="/contact?service=software-development" className={styles.primary}>Tell us what you’re working on</Link></div><div className={styles.principleList}>{[{ icon: Users, title: "People first.", copy: "Clear journeys, useful feedback and interfaces designed around the people doing the work." }, { icon: LockKeyhole, title: "Considered at every layer.", copy: "Permissions, data handling, validation and integrations planned alongside the features." }, { icon: GitBranch, title: "Ready for the next chapter.", copy: "Maintainable structure, documented decisions and a handover your team can use." }].map(item => <article key={item.title}><item.icon size={25} /><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}</div></div></section>
    <section className={styles.technology}><div className={styles.container}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>THE RIGHT TOOLS FOR YOUR BUILD</span><h2>Purpose first.<br /><span>Technology follows.</span></h2></div><p>We choose the stack around your requirements, existing systems and future plans.</p></div><div className={styles.techFilters} role="group" aria-label="Filter software technologies">{["All tools", "Interface", "Application", "Database"].map(item => <button type="button" key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className={styles.techGrid} aria-label={`${category} technologies`}>{filteredTools.map(item => <article key={item.name}><span><img src={item.logo} width={37} height={37} alt="" loading="lazy" /></span><div><strong>{item.name}</strong><small>{item.category}</small></div></article>)}</div><p className={styles.techNote}>Final technology choices are agreed during discovery and architecture planning.</p></div></section>
    <section className={styles.faq}><div className={styles.container}><div><span className={styles.eyebrow}>BEFORE WE GET STARTED</span><h2>Good questions.<br /><span>Clear answers.</span></h2><p>Something else on your mind?</p><Link href="/contact?service=software-development">Let’s talk about it</Link></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={20} /></summary><p>{answer}</p></details>)}</div></div></section>
  </div>;
}
