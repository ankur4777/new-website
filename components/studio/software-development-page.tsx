"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, CheckCheck,
  ChevronRight, CircleCheck, Code2, Database, FileCheck2, GitBranch,
  Layers3, LifeBuoy, LockKeyhole, Pause, Play, Plus, Rocket, Search,
  Settings2, ShieldCheck, Sparkles, Target, Terminal, Workflow, Wrench,
} from "lucide-react";
import styles from "./software-development-page.module.css";

const delivery = [
  { title: "Build", icon: Code2, label: "01 / MAKE IT WORK", headline: "Your workflow, translated into software.", copy: "Small, reviewable releases turn your business requirements into working features.", status: "Compiling your next idea" },
  { title: "Validate", icon: ShieldCheck, label: "02 / MAKE IT RELIABLE", headline: "Test the journeys that matter.", copy: "Check business rules, permissions and connected systems before a release.", status: "Checking the important details" },
  { title: "Release", icon: Rocket, label: "03 / MAKE IT USEFUL", headline: "Ready for your team’s next move.", copy: "A planned rollout, clear documentation and an agreed path for what comes next.", status: "Preparing a thoughtful handover" },
];
const capabilities = [
  { icon: Layers3, title: "Custom business software", copy: "Bring your everyday operations into one system, shaped around the way your team actually works.", tags: ["Internal tools", "CRM & operations", "Role-based portals"] },
  { icon: Workflow, title: "Workflow automation", copy: "Connect the repeatable steps. Give your people more time for the work that needs a human touch.", tags: ["Approvals", "Scheduled tasks", "Notifications"] },
  { icon: Database, title: "Systems that connect", copy: "Help your software share information with the tools you already use, through planned integrations.", tags: ["APIs & webhooks", "Data synchronisation", "Third-party tools"] },
  { icon: Wrench, title: "Legacy modernisation", copy: "Improve an existing system with a practical plan for its code, data and the people who depend on it.", tags: ["System reviews", "Migration planning", "Incremental upgrades"] },
];
const lifecycle = [
  { title: "Planning", short: "Plan", icon: Target, question: "Start with the right problem.", copy: "We explore how your business operates, who will use the software and what a useful first release should achieve.", deliverables: ["Business goals and success criteria", "Initial scope and priorities", "Risks, constraints and release direction"], outcome: "A shared project direction", artifact: "PROJECT BRIEF", note: "What should this software make easier?" },
  { title: "Requirements", short: "Define", icon: Search, question: "Make the essentials clear.", copy: "Turn conversations into specific workflows, business rules and acceptance criteria, so everyone knows what we are building.", deliverables: ["User journeys and business rules", "Feature backlog and acceptance criteria", "Integration and data requirements"], outcome: "An agreed set of requirements", artifact: "REQUIREMENTS MAP", note: "Who needs to do what, and why?" },
  { title: "Design", short: "Design", icon: Layers3, question: "See the system before we build.", copy: "Map the architecture, data and user experience together. Prototypes help us review important decisions early.", deliverables: ["Screen flows and interface prototypes", "Architecture and database design", "Permissions and integration approach"], outcome: "A reviewed design and technical plan", artifact: "SYSTEM BLUEPRINT", note: "How do all the pieces fit together?" },
  { title: "Development", short: "Build", icon: Code2, question: "Bring the blueprint to life.", copy: "Build in manageable iterations with regular demonstrations, so feedback can shape the product while it takes form.", deliverables: ["Working features in reviewable increments", "Connected interfaces and business logic", "Code reviews and implementation notes"], outcome: "Working software for review", artifact: "WORKING INCREMENT", note: "Build. Demonstrate. Refine." },
  { title: "Testing", short: "Test", icon: FileCheck2, question: "Check more than the happy path.", copy: "Validate key workflows, edge cases, permissions and integrations against the agreed requirements, then resolve the findings.", deliverables: ["Functional and integration checks", "Relevant security and performance checks", "User acceptance review and fixes"], outcome: "A release reviewed against its criteria", artifact: "VALIDATION REPORT", note: "Does it work for the people using it?" },
  { title: "Deployment", short: "Launch", icon: Rocket, question: "Make the move with a plan.", copy: "Prepare the target environment, data migration and release steps. Agree checks and a rollback approach before rollout.", deliverables: ["Environment and release configuration", "Migration and rollback planning", "Launch checks and handover guidance"], outcome: "A coordinated production rollout", artifact: "RELEASE CHECKLIST", note: "Ready for the real world." },
  { title: "Maintenance", short: "Evolve", icon: LifeBuoy, question: "Keep the software moving forward.", copy: "Use real feedback to guide improvements. Maintenance, updates and ongoing support are scoped around your system and team.", deliverables: ["Agreed support and maintenance scope", "Issue review and dependency updates", "A prioritised improvement backlog"], outcome: "A practical plan for the next release", artifact: "EVOLUTION BACKLOG", note: "Learn from use. Plan the next iteration." },
];
const stack = [
  ["TypeScript", "Language", "/icons/web-applications/typescript.svg"],
  ["PHP", "Backend", "/icons/web-applications/php.svg"],
  ["Laravel", "Framework", "/icons/web-development/laravel.svg"],
  ["Python", "Backend", "/icons/web-applications/python.svg"],
  ["Node.js", "Runtime", "/icons/web-applications/nodejs.svg"],
  ["PostgreSQL", "Database", "/icons/web-applications/postgresql.svg"],
  ["MySQL", "Database", "/icons/web-applications/mysql.svg"],
  ["MongoDB", "Database", "/icons/web-applications/mongodb.svg"],
];
const foundations = [
  { icon: LockKeyhole, title: "Considered security", copy: "Access rules, validation and data handling considered from the start." },
  { icon: GitBranch, title: "Room to evolve", copy: "Clear structure and deliberate architecture for future changes." },
  { icon: CheckCheck, title: "Quality at each step", copy: "Reviews and checks throughout the work, with agreed acceptance criteria." },
  { icon: FileCheck2, title: "A useful handover", copy: "Documentation and guidance your team can use after launch." },
];
const faqs = [
  ["Can we start with a smaller first release?", "Yes. We can prioritise the most valuable workflows for an initial release, then plan further features around feedback and your business priorities."],
  ["Can you work with our existing software?", "Yes. We begin with a review of the code, dependencies, data and current workflows. That helps us propose improvements and a realistic migration approach."],
  ["Can the software connect to tools we already use?", "We review the available APIs, permissions and data formats first. Integrations are then planned around those interfaces and the agreed project scope."],
  ["Who owns the finished software?", "Ownership, licensing, third-party components and handover expectations are documented in the project agreement before development begins."],
  ["What happens after launch?", "We can agree maintenance and support around your software, hosting environment and team. New features and improvements can be prioritised as the product evolves."],
];

// Both animated previews pause offscreen, in background tabs and for motion preferences.
function useCycle(length: number, delay: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [motionAllowed, setMotionAllowed] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => {
      const allowed = !media.matches && document.documentElement.dataset.motion !== "off";
      setMotionAllowed(allowed);
      setPlaying(allowed);
    };
    const visibility = () => setVisible(!document.hidden);
    preference();
    visibility();
    media.addEventListener("change", preference);
    const observer = new MutationObserver(preference);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-motion"] });
    document.addEventListener("visibilitychange", visibility);
    return () => { media.removeEventListener("change", preference); observer.disconnect(); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.2 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !inView || !visible || !motionAllowed) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % length), delay);
    return () => window.clearInterval(timer);
  }, [playing, inView, visible, motionAllowed, length, delay]);
  return { ref, index, playing, motionAllowed, select: (next: number) => { setIndex((next + length) % length); setPlaying(false); }, toggle: () => setPlaying(current => !current) };
}

function DeliveryPreview() {
  const cycle = useCycle(delivery.length, 3400);
  const current = delivery[cycle.index];
  return <div ref={cycle.ref} className={styles.workbench} data-stage={cycle.index} data-playing={cycle.playing} data-motion={cycle.motionAllowed ? "on" : "off"}>
    <div className={styles.workbenchTop}><span><i /> THE DELIVERY WORKBENCH</span><span className={styles.sample}>INTERACTIVE DEMO</span></div>
    <div className={styles.deliveryTabs} role="group" aria-label="Software delivery preview">
      {delivery.map((step, index) => <button key={step.title} type="button" aria-pressed={cycle.index === index} onClick={() => cycle.select(index)}><span><step.icon size={18} /></span><strong>{step.title}</strong><ChevronRight size={14} /></button>)}
    </div>
    <div className={styles.previewStage} key={cycle.index}>
      <div className={styles.previewHeader}><span><Terminal size={14} /> workflow / {current.title.toLowerCase()}</span><span className={styles.previewDots}><i /><i /><i /></span></div>
      {cycle.index === 0 && <div className={styles.buildScene}>
        <div className={styles.code}><span><b>01</b> <em>const</em> workflow = &#123;</span><span><b>02</b> &nbsp;name: <i>&quot;Your next idea&quot;</i>,</span><span><b>03</b> &nbsp;steps: [</span><span><b>04</b> &nbsp;&nbsp;<i>&quot;Request&quot;</i>,</span><span><b>05</b> &nbsp;&nbsp;<i>&quot;Review&quot;</i>,</span><span><b>06</b> &nbsp;&nbsp;<i>&quot;Approve&quot;</i></span><span><b>07</b> &nbsp;]</span><span><b>08</b> &#125;; <span className={styles.cursor}>▍</span></span></div>
        <div className={styles.moduleCards}><small>BUSINESS LOGIC</small><span><Workflow size={17} /> Workflows <Check size={14} /></span><span><LockKeyhole size={17} /> Permissions <Check size={14} /></span><span><Database size={17} /> Data layer <Check size={14} /></span></div>
      </div>}
      {cycle.index === 1 && <div className={styles.testScene}><div className={styles.testRing}><ShieldCheck size={41} /><span>Review<br /><strong>the essentials</strong></span></div><div className={styles.testChecks}>{["Business rules", "Role permissions", "Connected systems", "User acceptance"].map((text, index) => <span key={text} style={{ "--i": index } as CSSProperties}><CircleCheck size={17} />{text}<small>CHECK</small></span>)}</div></div>}
      {cycle.index === 2 && <div className={styles.releaseScene}><div className={styles.releaseBanner}><span><Sparkles size={17} /> A working idea.</span><Rocket size={29} /></div><div className={styles.releaseBoard}>{["Request", "Review", "Approve"].map((text, index) => <div key={text}><small>0{index + 1}</small><span className={styles.taskCard}><Check size={15} />{text}<i /></span><span className={styles.taskSkeleton} /></div>)}</div><div className={styles.releaseNote}><CircleCheck size={15} /> Sample approval workflow · ready for a team review</div></div>}
    </div>
    <div className={styles.previewCaption}><span className={styles.eyebrow}>{current.label}</span><h3>{current.headline}</h3><p>{current.copy}</p></div>
    <div className={styles.workbenchFoot}><span><i />{current.status}</span>{cycle.motionAllowed ? <button type="button" onClick={cycle.toggle} aria-label={cycle.playing ? "Pause delivery animation" : "Play delivery animation"}>{cycle.playing ? <Pause size={13} /> : <Play size={13} />}{cycle.playing ? "Pause" : "Play"}</button> : <span>Explore each stage ↑</span>}</div>
  </div>;
}

function LifecycleExplorer() {
  const cycle = useCycle(lifecycle.length, 5500);
  const current = lifecycle[cycle.index];
  const StageIcon = current.icon;
  const stageButtons = useRef<(HTMLButtonElement | null)[]>([]);
  return <div className={styles.lifecycleExplorer} ref={cycle.ref} data-stage={cycle.index} data-playing={cycle.playing} data-motion={cycle.motionAllowed ? "on" : "off"}>
    <div className={styles.orbitSide}>
      <div className={styles.orbit}>
        <svg className={styles.orbitLines} viewBox="0 0 480 480" fill="none" aria-hidden="true"><circle cx="240" cy="240" r="171" stroke="currentColor" strokeWidth="1" /><circle cx="240" cy="240" r="127" stroke="currentColor" strokeDasharray="2 7" /><circle className={styles.orbitProgress} cx="240" cy="240" r="171" pathLength="100" strokeWidth="2" strokeDasharray={`${(cycle.index + 1) / 7 * 100} 100`} transform="rotate(-90 240 240)" /><path d="M220 33h40M240 13v40M220 447h40M240 427v40" stroke="currentColor" /></svg>
        <div className={styles.orbitCenter} key={cycle.index}><span>THE DEVELOPMENT CYCLE</span><div><StageIcon size={33} /></div><strong>{current.title}</strong><small>0{cycle.index + 1} <i>/</i> 07</small></div>
        <div role="group" aria-label="SDLC stages" className={styles.orbitNodes}>
          {lifecycle.map((step, index) => {
            const angle = (index / 7) * Math.PI * 2 - Math.PI / 2;
            return <button ref={element => { stageButtons.current[index] = element; }} key={step.title} type="button" aria-label={`${index + 1}. ${step.title}`} aria-pressed={cycle.index === index} aria-controls="sdlc-detail" onClick={() => cycle.select(index)} onKeyDown={event => {
              let next: number | undefined;
              if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % 7;
              if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + 6) % 7;
              if (event.key === "Home") next = 0;
              if (event.key === "End") next = 6;
              if (next !== undefined) { event.preventDefault(); cycle.select(next); stageButtons.current[next]?.focus(); }
            }} style={{ left: `${50 + Math.cos(angle) * 35.6}%`, top: `${50 + Math.sin(angle) * 35.6}%` }}><span><step.icon size={21} /><small>0{index + 1}</small></span><strong>{step.short}</strong></button>;
          })}
        </div>
      </div>
      <div className={styles.orbitFooter}><span><i /> Click a stage to explore</span><span>Feedback feeds the next iteration <GitBranch size={14} /></span></div>
    </div>
    <div className={styles.stageCard} id="sdlc-detail" role="region" aria-label="Selected SDLC stage">
      <div className={styles.stageCardTop}><span>THE SDLC / 0{cycle.index + 1}</span><div>{cycle.motionAllowed ? <button type="button" onClick={cycle.toggle} aria-label={cycle.playing ? "Pause SDLC animation" : "Play SDLC animation"}>{cycle.playing ? <Pause size={13} /> : <Play size={13} />}{cycle.playing ? "Auto-playing" : "Play cycle"}</button> : <span>MANUAL EXPLORER</span>}</div></div>
      <div className={styles.stageContent} key={cycle.index}>
        <div className={styles.stageName}><span><StageIcon size={23} /></span><small>STAGE 0{cycle.index + 1} / {current.title.toUpperCase()}</small></div>
        <h3>{current.question}</h3><p>{current.copy}</p>
        <div className={styles.deliverables}><span>WHAT TAKES SHAPE</span>{current.deliverables.map(item => <div key={item}><Check size={15} />{item}</div>)}</div>
        <div className={styles.artifact}><FileCheck2 size={22} /><div><small>{current.artifact}</small><strong>{current.outcome}</strong></div><ArrowUpRight size={18} /></div>
      </div>
      <div className={styles.stageNav}><span>{current.note}</span><div><button type="button" aria-label="Previous SDLC stage" onClick={() => cycle.select(cycle.index - 1)}><ArrowLeft size={18} /></button><button type="button" aria-label="Next SDLC stage" onClick={() => cycle.select(cycle.index + 1)}><ArrowRight size={18} /></button></div></div>
      <div className={styles.stageTrack} aria-hidden="true">{lifecycle.map((stage, index) => <i key={stage.title} data-active={index === cycle.index} />)}</div>
    </div>
  </div>;
}

export default function SoftwareDevelopmentPage() {
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.container}>
        <Link href="/services" className={styles.back}><ArrowLeft size={14} /> ALL EXPERTISE</Link>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}><span className={styles.eyebrow}><i /> SOFTWARE DEVELOPMENT</span><h1>Built around you.<br /><em>Ready for<br className={styles.desktopBreak} /> what’s next.</em></h1><p>Custom software that fits your business. Connect your systems, simplify everyday work and give your next idea a solid foundation.</p><div className={styles.heroActions}><Link href="/contact?service=software-development" className={styles.primary}>Let’s build your software <ArrowUpRight size={18} /></Link><a href="#software-lifecycle" className={styles.textLink}>Explore our process <ArrowDown size={16} /></a></div><div className={styles.heroNote}><span><Code2 size={17} /></span><p>Your processes.<br /><strong>Your possibilities. Your software.</strong></p></div></div>
          <DeliveryPreview />
        </div>
        <div className={styles.heroBottom}><span><i /> FROM COMPLEXITY TO CLARITY</span><div><span>Thoughtfully planned</span><i /><span>Built in iterations</span><i /><span>Made to evolve</span></div></div>
      </div>
    </section>
    <section className={styles.services} id="software-services"><div className={styles.container}>
      <div className={styles.sectionHeading}><div><span className={styles.eyebrow}>WHAT WE CAN BUILD</span><h2>Less working around it.<br /><em>More getting things done.</em></h2></div><p>From a single bottleneck to a connected business system, we start with what your team needs to do better.</p></div>
      <div className={styles.serviceGrid}>{capabilities.map((item, index) => <article key={item.title}><div className={styles.serviceTop}><span><item.icon size={26} /></span><small>0{index + 1} /</small></div><h3>{item.title}</h3><p>{item.copy}</p><div className={styles.serviceTags}>{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div><Link href="/contact?service=software-development" aria-label={`Discuss ${item.title.toLowerCase()}`}>Let’s explore it <ArrowUpRight size={17} /></Link></article>)}</div>
    </div></section>
    <section className={styles.lifecycle} id="software-lifecycle"><div className={styles.container}>
      <div className={styles.sectionHeading}><div><span className={styles.eyebrow}><i /> FROM FIRST IDEA TO NEXT ITERATION</span><h2>Good software has<br /><em>a life beyond launch.</em></h2></div><div className={styles.lifecycleIntro}><strong>Software Development Life Cycle</strong><p>Seven connected stages. One shared direction. Explore how an idea becomes useful software, and how we keep improving it.</p></div></div>
      <LifecycleExplorer />
      <div className={styles.lifecycleNote}><GitBranch size={18} /><p>Progress is a conversation. Reviews and feedback connect these stages, so the plan can evolve with what we learn.</p><span>PLAN → BUILD → LEARN ↗</span></div>
    </div></section>
    <section className={styles.quality}><div className={styles.container}><div className={styles.qualityIntro}><span className={styles.eyebrow}>BUILT WITH INTENTION</span><h2>The details you<br />might not see.<br /><em>The difference<br />your team feels.</em></h2><p>Useful software needs more than features. We consider how it behaves, how it is maintained and how your people will work with it.</p><Link href="/contact?service=software-development" className={styles.textLink}>Tell us about your workflow <ArrowUpRight size={17} /></Link></div><div className={styles.foundationList}>{foundations.map((item, index) => <article key={item.title}><span><item.icon size={22} /></span><div><small>0{index + 1}</small><h3>{item.title}</h3><p>{item.copy}</p></div><Check size={18} /></article>)}</div></div></section>
    <section className={styles.technology}><div className={styles.container}><div className={styles.sectionHeading}><div><span className={styles.eyebrow}>THE TOOLKIT</span><h2>The right tools.<br /><em>For your kind of challenge.</em></h2></div><p>A considered stack, chosen around your requirements, existing systems and the people who will maintain it.</p></div><div className={styles.techGrid}>{stack.map(([name, type, logo]) => <article key={name}><span><img src={logo} alt="" width={35} height={35} loading="lazy" /></span><strong>{name}</strong><small>{type}</small></article>)}</div><div className={styles.techNote}><Settings2 size={17} /><span>Technology choices are agreed during discovery and architecture planning.</span></div></div></section>
    <section className={styles.faq}><div className={styles.container}><div><span className={styles.eyebrow}>A FEW GOOD QUESTIONS</span><h2>Before we<br /><em>write a line.</em></h2><p>Let’s make the important things clear.</p></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}</div></div></section>
    <section className={styles.cta}><div className={styles.container}><span className={styles.eyebrow}>YOUR NEXT CHAPTER STARTS HERE</span><h2>A better way to work.<br /><em>Let’s build it.</em></h2><p>Tell us what’s slowing your team down, or what you’re ready to create.</p><Link href="/contact?service=software-development" className={styles.primary}>Talk about your project <ArrowUpRight size={19} /></Link><span className={styles.ctaMark} aria-hidden="true">&#123; &#125;</span></div></section>
  </div>;
}
