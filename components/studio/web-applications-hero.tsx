"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  CircleDot,
  ClipboardCheck,
  FileBarChart,
  FolderOpen,
  LayoutDashboard,
  LockKeyhole,
  Pause,
  Play,
  RotateCcw,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import styles from "./web-applications-hero.module.css";

const examples = [
  {
    name: "Project approvals",
    icon: FolderOpen,
    title: "Website launch",
    subtitle: "A clear path from a new request to a live project.",
    category: "DESIGN & DEVELOPMENT",
    person: "Maya Chen",
    initials: "MC",
    assignment: "Project owner",
    steps: ["Request", "Review", "Approve", "Launch"],
    statuses: ["New request", "In review", "Approved", "Live"],
    actions: [
      "Start review",
      "Approve project",
      "Launch project",
      "Run sample again",
    ],
    events: [
      "Launch request received",
      "Design and content reviewed",
      "Project approved by the team",
      "Website release is ready",
    ],
    outcome: "Ready to meet the world.",
  },
  {
    name: "Team access",
    icon: Users,
    title: "A new team member",
    subtitle: "The right people. The right permissions. One connected flow.",
    category: "PEOPLE & PERMISSIONS",
    person: "Jordan Reed",
    initials: "JR",
    assignment: "Workspace member",
    steps: ["Request", "Verify", "Approve", "Grant"],
    statuses: ["Access requested", "Verifying", "Approved", "Access active"],
    actions: [
      "Verify request",
      "Approve access",
      "Grant access",
      "Run sample again",
    ],
    events: [
      "Workspace invitation requested",
      "Team and role verified",
      "Access approved by an admin",
      "Editor permissions granted",
    ],
    outcome: "Your team, ready to work.",
  },
  {
    name: "Reporting",
    icon: FileBarChart,
    title: "The monthly picture",
    subtitle: "From connected data to a report your team can act on.",
    category: "DATA & REPORTING",
    person: "Sam Taylor",
    initials: "ST",
    assignment: "Report owner",
    steps: ["Schedule", "Process", "Review", "Deliver"],
    statuses: ["Scheduled", "Processing", "Reviewed", "Delivered"],
    actions: [
      "Process report",
      "Review report",
      "Deliver report",
      "Run sample again",
    ],
    events: [
      "Monthly summary scheduled",
      "Report data prepared",
      "Report reviewed by the team",
      "Summary delivered to the workspace",
    ],
    outcome: "Clarity, delivered.",
  },
];
const stepIcons = [CircleDot, Search, ClipboardCheck, Send];

export default function WebApplicationsHero() {
  const section = useRef<HTMLElement>(null);
  const [example, setExample] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [visible, setVisible] = useState(true);
  const [view, setView] = useState<"workflow" | "activity">("workflow");
  const [announcement, setAnnouncement] = useState("");
  const app = examples[example];
  const complete = step === 3;

  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const preferences = () =>
      setPlaying(
        !media.matches && document.documentElement.dataset.motion !== "off",
      );
    preferences();
    media.addEventListener("change", preferences);
    const motion = new MutationObserver(preferences);
    motion.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0 },
    );
    if (section.current) observer.observe(section.current);
    const visibility = () => setVisible(!document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      media.removeEventListener("change", preferences);
      motion.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
    };
  }, []);

  useEffect(() => {
    if (!playing || !inView || !visible) return;
    const timer = window.setInterval(
      () => setStep((current) => (current + 1) % 4),
      2400,
    );
    return () => window.clearInterval(timer);
  }, [playing, inView, visible, example]);

  function choose(index: number) {
    setExample(index);
    setStep(0);
    setPlaying(false);
    setAnnouncement(`${examples[index].name} sample selected.`);
  }
  function advance() {
    const next = complete ? 0 : step + 1;
    setPlaying(false);
    setStep(next);
    setAnnouncement(complete ? "Sample restarted." : app.events[next]);
  }
  function reset() {
    setPlaying(false);
    setStep(0);
    setAnnouncement("Sample reset to the first step.");
  }
  return (
    <section
      ref={section}
      className={styles.hero}
      aria-labelledby="web-app-hero-title"
      data-step={step}
      data-playing={playing}
    >
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.topline}>
          <Link href="/services">← All expertise</Link>
          <span>WEB APPLICATION DEVELOPMENT</span>
        </div>
        <div className={styles.heading}>
          <div>
            <span className={styles.eyebrow}>LESS FRICTION. MORE FORWARD.</span>
            <h1 id="web-app-hero-title">
              Built around
              <br />
              <em>how you work.</em>
            </h1>
          </div>
          <div className={styles.intro}>
            <p>
              Custom dashboards, customer portals and SaaS products that bring
              your people, data and everyday work together.
            </p>
            <div className={styles.actions}>
              <Link
                className={styles.primary}
                href="/contact?service=web-applications"
              >
                Let’s build your application <ArrowUpRight size={18} />
              </Link>
              <a className={styles.secondary} href="#application-explorer">
                Explore the possibilities <ArrowDown size={15} />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.product}>
          <div className={styles.browser}>
            <span>
              <i />
              <i />
              <i />
            </span>
            <span>
              <LockKeyhole size={10} /> relay.workspace / overview
            </span>
            <span>INTERACTIVE CONCEPT</span>
          </div>
          <div className={styles.workspace}>
            <aside
              className={styles.sidebar}
              aria-label="Hero sample navigation"
            >
              <div className={styles.brand}>
                <span>
                  <Workflow size={20} />
                </span>
                <strong>
                  relay<span>®</span>
                </strong>
              </div>
              <span className={styles.navLabel}>WORKSPACE</span>
              <button
                type="button"
                aria-pressed={view === "workflow"}
                onClick={() => setView("workflow")}
              >
                <LayoutDashboard size={15} /> Overview
              </button>
              <button
                type="button"
                aria-pressed={view === "activity"}
                onClick={() => setView("activity")}
              >
                <CircleDot size={15} /> Activity <span>{step + 1}</span>
              </button>
              <div className={styles.sideBottom}>
                <ShieldCheck size={17} />
                <div>
                  <strong>Made for your team</strong>
                  <span>Roles. Access. Clarity.</span>
                </div>
              </div>
            </aside>
            <div className={styles.main}>
              <header className={styles.appHeader}>
                <div>
                  <span>
                    Your workspace <ChevronRight size={11} /> Overview
                  </span>
                  <h2>Good work. In motion.</h2>
                </div>
                <div className={styles.previewControls}>
                  <button
                    type="button"
                    onClick={reset}
                    aria-label="Reset hero sample"
                  >
                    <RotateCcw size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label={
                      playing ? "Pause hero animation" : "Play hero animation"
                    }
                    onClick={() => setPlaying(!playing)}
                  >
                    {playing ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  <span className={styles.profile}>MC</span>
                </div>
              </header>
              <div
                className={styles.examples}
                role="group"
                aria-label="Choose a hero workflow"
              >
                {examples.map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    aria-pressed={example === index}
                    onClick={() => choose(index)}
                  >
                    <item.icon size={14} />
                    {item.name}
                  </button>
                ))}
              </div>
              <div className={styles.content}>
                <div className={styles.request}>
                  <div className={styles.requestTop}>
                    <span>{app.category}</span>
                    <span className={styles.status} data-complete={complete}>
                      <i />
                      {app.statuses[step]}
                    </span>
                  </div>
                  <div className={styles.requestTitle}>
                    <span className={styles.requestIcon}>
                      <app.icon size={23} />
                    </span>
                    <div>
                      <h3>{app.title}</h3>
                      <p>{app.subtitle}</p>
                    </div>
                  </div>
                  {view === "workflow" ? (
                    <>
                      <div
                        className={styles.journey}
                        role="group"
                        aria-label="Sample workflow steps"
                      >
                        <div className={styles.track} aria-hidden="true">
                          <i style={{ width: `${(step / 3) * 100}%` }} />
                        </div>
                        {app.steps.map((name, index) => {
                          const Icon = stepIcons[index];
                          return (
                            <button
                              type="button"
                              key={name}
                              data-state={
                                index < step
                                  ? "done"
                                  : index === step
                                    ? "active"
                                    : "next"
                              }
                              aria-pressed={step === index}
                              aria-label={`Preview ${name} step`}
                              onClick={() => {
                                setStep(index);
                                setPlaying(false);
                                setAnnouncement(app.events[index]);
                              }}
                            >
                              <span>
                                {index < step ? (
                                  <Check size={16} />
                                ) : (
                                  <Icon size={17} />
                                )}
                              </span>
                              <strong>{name}</strong>
                            </button>
                          );
                        })}
                      </div>
                      <div className={styles.progressSummary}>
                        <span>{step + 1} of 4 steps</span>
                        <span>
                          {complete
                            ? "Workflow complete"
                            : "Moving the right work forward"}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className={styles.activityView}>
                      {app.events.slice(0, step + 1).map((event, index) => (
                        <div key={event}>
                          <span>
                            <Check size={13} />
                          </span>
                          <p>{event}</p>
                          <small>
                            {index === step ? "Just now" : "Earlier"}
                          </small>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className={styles.requestBottom}>
                    <div className={styles.owner}>
                      <span>{app.initials}</span>
                      <div>
                        <strong>{app.person}</strong>
                        <small>{app.assignment}</small>
                      </div>
                    </div>
                    <button
                      type="button"
                      className={styles.advance}
                      onClick={advance}
                    >
                      {app.actions[step]}
                      {complete ? (
                        <RotateCcw size={14} />
                      ) : (
                        <ArrowRight size={15} />
                      )}
                    </button>
                  </div>
                </div>
                <aside
                  className={styles.feed}
                  aria-label="Sample workflow activity"
                >
                  <div className={styles.feedHeading}>
                    <span>
                      <span className={styles.liveDot} /> Live activity
                    </span>
                    <Bell size={14} />
                  </div>
                  <div className={styles.feedEntries}>
                    {app.events
                      .slice(0, step + 1)
                      .reverse()
                      .map((event, index) => (
                        <div
                          key={`${example}-${event}`}
                          className={styles.feedItem}
                        >
                          <span>
                            {index === 0 && !complete ? (
                              <CircleDot size={14} />
                            ) : (
                              <Check size={13} />
                            )}
                          </span>
                          <div>
                            <p>{event}</p>
                            <small>
                              {index === 0
                                ? "Just now"
                                : "Earlier in this workflow"}
                            </small>
                          </div>
                        </div>
                      ))}
                  </div>
                  <div className={styles.outcome} data-complete={complete}>
                    <span>
                      {complete ? (
                        <CheckCheck size={22} />
                      ) : (
                        <Settings2 size={22} />
                      )}
                    </span>
                    <strong>
                      {complete ? app.outcome : "Everything, connected."}
                    </strong>
                    <p>
                      {complete
                        ? "A finished flow. A simpler working day."
                        : "One place for the people, permissions and steps that matter."}
                    </p>
                  </div>
                </aside>
              </div>
              <div className={styles.appFooter}>
                <span>
                  <i />{" "}
                  {playing
                    ? "Workflow preview is running"
                    : "You’re in control · try a step above"}
                </span>
                <span>Sample data · nothing is submitted</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.caption}>
          <span>
            <Sparkles size={14} /> A small glimpse of what we can build
            together.
          </span>
          <span>
            SELECT A WORKFLOW. MAKE IT MOVE. <ArrowUpRight size={12} />
          </span>
        </div>
        <span className={styles.srOnly} aria-live="polite">
          {announcement}
        </span>
      </div>
    </section>
  );
}
