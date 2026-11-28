"use client";

import Link from "next/link";
import { useState } from "react";
import ServerDefender from "./server-defender";
import WebsiteShowcase, { TechnologyStack } from "./web-showcase";
import {
  ArrowUpRight,
  ArrowRight,
  Smartphone,
  Check,
  Globe2,
  ShoppingBag,
  Layers3,
  MousePointer2,
  Code2,
  Search,
  Gauge,
  Accessibility,
  PanelTop,
  Sparkles,
} from "lucide-react";
import styles from "./web-development-page.module.css";

const websiteTypes = [
  {
    name: "Business website",
    tag: "A home for your brand",
    description:
      "Introduce your business, explain your services and give visitors a clear path to get in touch.",
    features: [
      "Custom page layouts",
      "Services & company content",
      "Enquiry form integration",
      "Responsive navigation",
    ],
    icon: Globe2,
  },
  {
    name: "Online store",
    tag: "From browsing to buying",
    description:
      "Make products easy to discover, compare and buy, with a store you can manage as your catalogue grows.",
    features: [
      "Product & collection pages",
      "Cart & checkout integration",
      "Store content management",
      "Mobile shopping experience",
    ],
    icon: ShoppingBag,
  },
  {
    name: "Landing page",
    tag: "One campaign. One clear action.",
    description:
      "Give your next launch or campaign a focused destination with a compelling offer and a clear next step.",
    features: [
      "Campaign-focused design",
      "Offer & benefit sections",
      "Lead capture integration",
      "Tracking setup by scope",
    ],
    icon: MousePointer2,
  },
  {
    name: "CMS website",
    tag: "Your content, in your hands",
    description:
      "Keep your pages, articles and resources up to date through an editing experience planned around your team.",
    features: [
      "Editable content templates",
      "Articles & resource pages",
      "CMS configuration",
      "Editor handover & guidance",
    ],
    icon: Layers3,
  },
];
const foundations = [
  {
    icon: Smartphone,
    title: "Every screen considered",
    text: "Layouts, menus and interactions adapted for phones, tablets and desktops.",
  },
  {
    icon: Gauge,
    title: "Performance built in",
    text: "Considered image sizes, fonts and code to keep the browsing experience responsive.",
  },
  {
    icon: Search,
    title: "Ready to be discovered",
    text: "Semantic pages, useful metadata and search-friendly content structure.",
  },
  {
    icon: Accessibility,
    title: "Easier for everyone",
    text: "Clear hierarchy, keyboard navigation and readable contrast considered throughout.",
  },
];
export default function WebDevelopmentPage() {
  const [selected, setSelected] = useState(0);
  const website = websiteTypes[selected];
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.gridTexture} aria-hidden="true" />
        <div className={styles.container}>
          <Link href="/services" className={styles.back}>
            ← All expertise
          </Link>
          <div className={styles.heroGrid}>
            <div>
              <span className={styles.eyebrow}>
                <span /> WEB DEVELOPMENT
              </span>
              <h1>
                Your business.
                <br />A better
                <br />
                <em>digital home.</em>
              </h1>
              <p>
                Beautiful to explore. Simple to use. Built around the way your
                business works. We create websites that turn a first visit into
                a meaningful next step.
              </p>
              <div className={styles.actions}>
                <Link
                  className={styles.primary}
                  href="/contact?service=web-development"
                >
                  Let’s build your website <ArrowUpRight size={19} />
                </Link>
                <a href="#website-explorer" className={styles.textLink}>
                  Explore what we build <ArrowRight size={17} />
                </a>
              </div>
              <div className={styles.heroTags}>
                <span>
                  <Check size={14} /> Custom design
                </span>
                <span>
                  <Check size={14} /> Mobile ready
                </span>
                <span>
                  <Check size={14} /> Built to grow
                </span>
              </div>
            </div>
            <div className={styles.heroVisual}>
              <WebsiteShowcase compact />
            </div>
          </div>
        </div>
      </section>
      <section className={styles.promiseStrip}>
        <div className={styles.container}>
          <span>
            Strategy meets design.
            <br />
            <strong>Design meets development.</strong>
          </span>
          <div>
            <PanelTop size={19} /> Websites with purpose
          </div>
          <div>
            <Code2 size={19} /> Considered engineering
          </div>
          <div>
            <Sparkles size={19} /> Your brand, expressed
          </div>
        </div>
      </section>
      <section
        id="website-explorer"
        className={`${styles.section} ${styles.light}`}
      >
        <div className={styles.container}>
          <div className={styles.heading}>
            <div>
              <span className={styles.eyebrow}>FIND YOUR STARTING POINT</span>
              <h2>
                What are we
                <br />
                <em>building for you?</em>
              </h2>
            </div>
            <p>
              Explore a website type to see its focus, a sample design direction
              and what your build could include.
            </p>
          </div>
          <div className={styles.explorer}>
            <div
              className={styles.options}
              role="tablist"
              aria-label="Website types"
              aria-orientation="vertical"
            >
              {websiteTypes.map((type, index) => (
                <button
                  type="button"
                  role="tab"
                  key={type.name}
                  id={`website-type-${index}`}
                  aria-selected={selected === index}
                  aria-controls="website-panel"
                  tabIndex={selected === index ? 0 : -1}
                  onClick={() => setSelected(index)}
                  onKeyDown={(e) => {
                    if (
                      ["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)
                    ) {
                      e.preventDefault();
                      const next =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? websiteTypes.length - 1
                            : (selected +
                                (e.key === "ArrowDown"
                                  ? 1
                                  : websiteTypes.length - 1)) %
                              websiteTypes.length;
                      setSelected(next);
                      document.getElementById(`website-type-${next}`)?.focus();
                    }
                  }}
                >
                  <type.icon size={21} />
                  <span>
                    <strong>{type.name}</strong>
                    <small>{type.tag}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </div>
            <div
              id="website-panel"
              role="tabpanel"
              aria-labelledby={`website-type-${selected}`}
              className={styles.explorerPanel}
            >
              <WebsiteShowcase type={selected} />
              <div className={styles.previewDetails}>
                <p>{website.description}</p>
                <ul>
                  {website.features.map((feature) => (
                    <li key={feature}>
                      <Check size={14} />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  className={styles.textLink}
                  href={`/contact?service=web-development&interest=${encodeURIComponent(website.name)}`}
                >
                  Discuss my {website.name.toLowerCase()}{" "}
                  <ArrowRight size={16} />
                </Link>
              </div>
              <small className={styles.caption}>
                Illustrative design concepts · final scope is tailored to your
                project
              </small>
            </div>
          </div>
        </div>
      </section>
      <ServerDefender />
      <TechnologyStack />
      <section className={`${styles.section} ${styles.foundation}`}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <div>
              <span className={styles.eyebrow}>MORE THAN WHAT YOU SEE</span>
              <h2>
                Looks are the start.
                <br />
                <em>The details make it work.</em>
              </h2>
            </div>
            <p>
              The experience behind the design matters just as much as the first
              impression.
            </p>
          </div>
          <div className={styles.foundationGrid}>
            {foundations.map((item) => (
              <article key={item.title}>
                <item.icon size={27} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.conceptSection}`}>
        <div className={`${styles.container} ${styles.conceptGrid}`}>
          <Link
            href="/work/orbit"
            className={styles.conceptArt}
            aria-label="Explore the Orbit website concept"
          >
            <span>ORBIT / DESIGN CONCEPT</span>
            <div className={styles.orbitArt} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <strong>
              Different
              <br />
              by <em>design.</em>
            </strong>
            <div>
              <span>BRAND EXPERIENCE · WEB DESIGN</span>
              <ArrowUpRight size={28} />
            </div>
          </Link>
          <div>
            <span className={styles.eyebrow}>
              A GLIMPSE OF THE POSSIBILITIES
            </span>
            <h2>
              A website people
              <br />
              <em>want to explore.</em>
            </h2>
            <p>
              Distinctive typography. A clear story. Interactions that invite
              discovery. See how these elements come together in our Orbit
              design concept.
            </p>
            <Link className={styles.textLink} href="/work/orbit">
              Explore the concept <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.process}`}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <div>
              <span className={styles.eyebrow}>
                FROM THE FIRST CONVERSATION
              </span>
              <h2>
                Clear steps.
                <br />
                <em>A shared direction.</em>
              </h2>
            </div>
            <p>
              You’re part of the process, with space to review the work before
              it moves forward.
            </p>
          </div>
          <div className={styles.processGrid}>
            {[
              {
                title: "Discover & define",
                copy: "We understand your audience, content, priorities and the features your website needs.",
              },
              {
                title: "Design & refine",
                copy: "We shape the page structure and visual direction, then refine it with your feedback.",
              },
              {
                title: "Develop & test",
                copy: "We build the approved experience and check key pages, devices and interactions.",
              },
              {
                title: "Launch & hand over",
                copy: "We prepare your website for launch and walk you through the agreed editing tools.",
              },
            ].map((step, index) => (
              <article key={step.title}>
                <span className={styles.stepDot} aria-hidden="true" />
                <small>
                  {index === 0
                    ? "DISCOVERY"
                    : index === 1
                      ? "DESIGN"
                      : index === 2
                        ? "DEVELOPMENT"
                        : "DELIVERY"}
                </small>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.handover}`}>
        <div className={`${styles.container} ${styles.handoverGrid}`}>
          <div>
            <span className={styles.eyebrow}>READY FOR WHAT COMES NEXT</span>
            <h2>
              Built for your business.
              <br />
              <em>Ready for your team.</em>
            </h2>
            <p>
              We agree the scope before we start, including the pages,
              integrations, content responsibilities and support you need.
            </p>
            <Link
              className={styles.primary}
              href="/contact?service=web-development"
            >
              Tell us about your project <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className={styles.checklist}>
            <div>
              <Layers3 size={24} />
              <strong>A thoughtful handover</strong>
            </div>
            {[
              "Agreed pages and responsive layouts",
              "Connected forms and scoped integrations",
              "Page titles, metadata and launch checks",
              "CMS guidance where included",
              "An agreed plan for ongoing support",
            ].map((item) => (
              <p key={item}>
                <Check size={17} />
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.faq}`}>
        <div className={`${styles.container} ${styles.faqGrid}`}>
          <div>
            <span className={styles.eyebrow}>BEFORE WE BUILD</span>
            <h2>
              A few things
              <br />
              <em>you might be wondering.</em>
            </h2>
          </div>
          <div>
            {[
              {
                q: "Can you redesign my existing website?",
                a: "Yes. We review your current website, identify what needs to stay and plan improvements around your audience, content and business goals.",
              },
              {
                q: "Will my website work on mobile?",
                a: "Yes. Responsive layouts and navigation are part of the build. We check the key page templates and user journeys across appropriate screen sizes.",
              },
              {
                q: "Will I be able to update the content?",
                a: "If you need regular updates, we can include a CMS with content templates and editing guidance. We choose the setup around the content your team manages.",
              },
              {
                q: "Can you build an online store?",
                a: "Yes. We can include product pages, collections, cart, checkout integration and store management in the agreed project scope.",
              },
              {
                q: "How long will it take, and what will it cost?",
                a: "Timing and cost depend on the page count, design requirements, integrations and content readiness. We define the scope and provide an estimate after discussing your project.",
              },
              {
                q: "Do you help after launch?",
                a: "We can discuss ongoing updates, maintenance and support. The coverage, response expectations and costs are agreed separately so you know what is included.",
              },
            ].map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span>+</span>
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className={styles.cta}>
        <div className={styles.container}>
          <span className={styles.eyebrow}>
            LET’S GIVE YOUR BUSINESS A NEW HOME
          </span>
          <h2>
            Your next chapter.
            <br />
            <em>One great website away.</em>
          </h2>
          <p>
            A new idea, a growing business or a website ready for a fresh start.
            Let’s build something that feels like you.
          </p>
          <Link
            className={styles.primary}
            href="/contact?service=web-development"
          >
            Start the conversation <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </div>
  );
}
