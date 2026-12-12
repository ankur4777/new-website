import Link from "next/link";
import { Eyebrow, Button, Arrow } from "@/components/studio/ui";
import { processSteps } from "@/lib/studio-content";
import { Check, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
export const metadata: Metadata = { description: "Explore our four-stage project process from discovery through design, development, testing and handover.", title: "Our approach" };
const deliverables = [
  [
    "Business and audience understanding",
    "Shared goals and priorities",
    "A considered project scope",
  ],
  [
    "Content and user journeys",
    "Visual direction and key screens",
    "Interactive prototypes",
  ],
  [
    "Iterative implementation",
    "Regular project reviews",
    "Testing the important journeys",
  ],
  [
    "Launch and handover planning",
    "Documentation and training",
    "Next steps and support options",
  ],
];
export default function ProcessPage() {
  return (
    <>
      <section className="section-wrap page-hero process-hero">
        <Eyebrow>OUR APPROACH / A CLEAR WAY FORWARD</Eyebrow>
        <h1>
          Great things don’t
          <br />
          <span className="gradient-text">happen by accident.</span>
        </h1>
        <p>
          A little structure creates a lot of possibility. Our approach keeps
          the important questions, people, and decisions connected from
          beginning to beyond.
        </p>
        <div className="process-track" aria-label="Four project stages">
          {processSteps.map((s, i) => (
            <Link href={`#stage-${i}`} key={s.name}>
              <span>{s.number}</span>
              {s.name}
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </section>
      <div className="light-band approach-paper">
      <section className="section-wrap process-timeline">
        {processSteps.map((s, i) => (
          <article
            className="timeline-stage reveal"
            key={s.name}
            id={`stage-${i}`}
          >
            <span className="timeline-number">{s.number}</span>
            <div className="timeline-main">
              <Eyebrow>{s.name.toUpperCase()}</Eyebrow>
              <h2>{s.line}</h2>
              <p>{s.description}</p>
              <span className="timeline-output">
                <Check size={15} />
                {s.output}
              </span>
            </div>
            <div className="timeline-deliverables">
              <span>WHAT THIS LOOKS LIKE</span>
              {deliverables[i].map((d) => (
                <p key={d}>
                  <span>↗</span>
                  {d}
                </p>
              ))}
            </div>
          </article>
        ))}
      </section>
      </div>
      <section className="section-wrap section-space delivery-section">
        <div className="section-heading"><div><Eyebrow>GET READY FOR A GOOD START</Eyebrow><h2>Bring the essentials.<br/><span className="muted">We’ll shape the rest together.</span></h2></div></div>
        <div className="delivery-grid">
          <article><span>01 / YOUR GOAL</span><h3>What needs to change?</h3><p>Tell us about the problem, the audience and the result you want.</p></article>
          <article><span>02 / EXISTING MATERIAL</span><h3>What do you already have?</h3><p>Share relevant brand assets, content or existing system details once a secure access method is agreed.</p></article>
          <article><span>03 / PRIORITIES</span><h3>What comes first?</h3><p>Bring a rough timeline, budget range and your must-have features. It’s fine if these are still open.</p></article>
        </div>
        <Link href="/contact" className="text-link">Prepare a project brief <Arrow/></Link>
      </section>
      <section className="section-wrap section-space process-promise">
        <Eyebrow>THROUGH EVERY STAGE</Eyebrow>
        <h2>
          Clarity in the process.
          <br />
          <span className="serif-word">Creativity in the possibilities.</span>
        </h2>
        <div>
          <p>
            You know what’s happening, why it matters, and what comes next. A
            shared direction gives the work room to become something special.
          </p>
          <Button href="/contact">Start the conversation</Button>
        </div>
      </section>
    </>
  );
}
