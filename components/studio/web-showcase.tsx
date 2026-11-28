"use client";

import { useState, type PointerEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Maximize2,
  Minus,
  Monitor,
  Plus,
  RotateCcw,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import styles from "./web-showcase.module.css";

const demoNames = ["Studio", "Store", "Launch", "Journal"];
const domains = [
  "northstudio.example",
  "formandfield.example",
  "offgrid.example",
  "theedit.example",
];
const imagePath = "/images/web-development/";
const technologies = [
  {
    name: "HTML",
    logo: "html5",
    category: "Web foundations",
    description:
      "A clear page structure helps people, browsers and search engines understand your content.",
  },
  {
    name: "CSS",
    logo: "css",
    category: "Visual design",
    description:
      "Responsive layouts, brand styling and considered animation bring your design to life on every screen.",
  },
  {
    name: "JavaScript",
    logo: "javascript",
    category: "Interaction",
    description:
      "Make menus, product filters, forms and other website features respond naturally to your visitors.",
  },
  {
    name: "React",
    logo: "react",
    category: "Interactive experiences",
    description:
      "Build reusable interfaces for websites with more detailed interactions and evolving features.",
  },
  {
    name: "Next.js",
    logo: "nextdotjs",
    category: "Website framework",
    description:
      "Connect content, navigation and interactive features within a structured React website.",
  },
  {
    name: "WordPress",
    logo: "wordpress",
    category: "Content management",
    description:
      "Give your team a familiar way to publish pages, articles and regular content updates.",
  },
  {
    name: "Shopify",
    logo: "shopify",
    category: "Online commerce",
    description:
      "Manage your products, collections, orders and checkout through an established store platform.",
  },
  {
    name: "Laravel",
    logo: "laravel",
    category: "Custom development",
    description:
      "Support websites that need tailored workflows, business logic and custom integrations.",
  },
];

function StudioDemo() {
  const [project, setProject] = useState(0);
  const [showProjects, setShowProjects] = useState(false);
  return (
    <div className={styles.studio}>
      <nav className={styles.demoNav} aria-label="Sample studio navigation">
        <strong>
          north<span>®</span>
        </strong>
        <div>
          <button
            onClick={() => setShowProjects(false)}
            aria-pressed={!showProjects}
          >
            Studio
          </button>
          <button
            onClick={() => setShowProjects(true)}
            aria-pressed={showProjects}
          >
            Our spaces <ArrowUpRight size={12} />
          </button>
        </div>
      </nav>
      <div className={styles.studioHeading}>
        <span>INTERIORS WITH INTENTION</span>
        <h3>
          Good spaces.
          <br />
          <em>Better everyday.</em>
        </h3>
        <div>
          <p>Thoughtful interiors for the way you live, work and feel.</p>
          <button
            className={styles.roundButton}
            onClick={() => setShowProjects(!showProjects)}
            aria-label={
              showProjects ? "Close studio projects" : "Explore studio projects"
            }
          >
            {showProjects ? <Minus size={20} /> : <ArrowDown size={20} />}
          </button>
        </div>
      </div>
      <div className={styles.studioPhoto}>
        <img
          src={`${imagePath}${project ? "journal" : "studio"}.webp`}
          alt={
            project
              ? "Modern workspace with glass walls and warm timber finishes"
              : "Sunlit living room with natural materials and considered furnishings"
          }
          width="1400"
          height={project ? 935 : 1050}
          loading="eager"
        />
        <span>{project ? "The working studio" : "The everyday sanctuary"}</span>
        <div
          className={styles.projectSwitch}
          aria-label="Select studio project"
        >
          {["Living", "Working"].map((name, index) => (
            <button
              key={name}
              aria-pressed={project === index}
              onClick={() => setProject(index)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      {showProjects && (
        <div className={styles.studioDetails}>
          <span>OUR APPROACH</span>
          <h4>A place for your life to happen.</h4>
          <p>
            Natural materials, softer light and spaces that feel like you.
            Explore our living and working directions using the image controls.
          </p>
        </div>
      )}
      <div className={styles.demoFooter}>
        <span>Spaces with a sense of belonging.</span>
        <span>Independent design studio ↗</span>
      </div>
    </div>
  );
}

function StoreDemo() {
  const [items, setItems] = useState<Record<string, number>>({
    Graphite: 0,
    "Soft silver": 0,
  });
  const quantity = Object.values(items).reduce(
    (total, count) => total + count,
    0,
  );
  const [bagOpen, setBagOpen] = useState(false);
  const [finish, setFinish] = useState("Graphite");
  return (
    <div className={styles.store}>
      <div className={styles.storeNotice}>
        Objects for a slower kind of everyday.
      </div>
      <nav className={styles.demoNav} aria-label="Sample store navigation">
        <strong>
          form<span>&</span>field
        </strong>
        <button
          onClick={() => setBagOpen(!bagOpen)}
          aria-expanded={bagOpen}
          aria-label={`Open sample bag, ${quantity} items`}
        >
          <ShoppingBag size={16} /> Bag ({quantity})
        </button>
      </nav>
      <div className={styles.productGrid}>
        <div className={styles.productImage}>
          <img
            src={`${imagePath}store.webp`}
            alt="Minimal graphite desk lamp with a sculptural adjustable shade"
            width="1400"
            height="2100"
            loading="lazy"
          />
          <span>THE EVERYDAY COLLECTION</span>
        </div>
        <div className={styles.productCopy}>
          <span>LIGHTING / DESK LAMPS</span>
          <h3>
            A little light.
            <br />
            <em>A lot of atmosphere.</em>
          </h3>
          <p>
            The Arc lamp. A clean silhouette, a quiet corner and a warmer way to
            end the day.
          </p>
          <div className={styles.productFinish}>
            <span>Finish · {finish}</span>
            <div>
              {["Graphite", "Soft silver"].map((color) => (
                <button
                  key={color}
                  aria-pressed={finish === color}
                  aria-label={`Choose ${color} lamp finish`}
                  onClick={() => setFinish(color)}
                  style={{
                    background: color === "Graphite" ? "#3f4544" : "#b7bcb7",
                  }}
                >
                  {finish === color && <Check size={12} />}
                </button>
              ))}
            </div>
            <small>
              {finish === "Soft silver"
                ? "Soft silver finish selected · graphite shown"
                : "Graphite finish shown"}
            </small>
          </div>
          <button
            className={styles.demoButton}
            onClick={() => {
              setItems((current) => ({
                ...current,
                [finish]: current[finish] + 1,
              }));
              setBagOpen(true);
            }}
          >
            Add to sample bag <Plus size={15} />
          </button>
          <span className={styles.demoHint}>Interactive store concept</span>
        </div>
      </div>
      {bagOpen && (
        <aside className={styles.bag} aria-label="Sample shopping bag">
          <div>
            <h4>Your sample bag</h4>
            <button
              onClick={() => setBagOpen(false)}
              aria-label="Close sample bag"
            >
              <X size={18} />
            </button>
          </div>
          {quantity > 0 ? (
            <>
              {Object.entries(items)
                .filter(([, count]) => count > 0)
                .map(([color, count]) => (
                  <div className={styles.bagItem} key={color}>
                    <img
                      src={`${imagePath}store.webp`}
                      alt="Arc desk lamp"
                      width="70"
                      height="85"
                    />
                    <strong>Arc lamp</strong>
                    <p>{color}</p>
                    <div className={styles.quantity}>
                      <button
                        aria-label={`Remove one ${color} lamp`}
                        onClick={() =>
                          setItems((current) => ({
                            ...current,
                            [color]: Math.max(0, current[color] - 1),
                          }))
                        }
                      >
                        <Minus size={15} />
                      </button>
                      <span>{count}</span>
                      <button
                        aria-label={`Add one ${color} lamp`}
                        onClick={() =>
                          setItems((current) => ({
                            ...current,
                            [color]: current[color] + 1,
                          }))
                        }
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              <small>Demo interaction · no purchase is placed.</small>
            </>
          ) : (
            <p>Your sample bag is empty. Add a lamp to try it.</p>
          )}
        </aside>
      )}
      <div className={styles.demoFooter}>
        <span>Considered objects. Lasting character.</span>
        <span>Design / Function / Everyday</span>
      </div>
    </div>
  );
}

function LaunchDemo() {
  const [showProgramme, setShowProgramme] = useState(false);
  const [session, setSession] = useState("Creative reset");
  return (
    <div className={styles.launch}>
      <div className={styles.launchHero}>
        <img
          src={`${imagePath}retreat.webp`}
          alt="Expansive mountain valley and forest landscape"
          width="1400"
          height="933"
          loading="lazy"
        />
        <nav className={styles.demoNav} aria-label="Sample retreat navigation">
          <strong>offgrid.</strong>
          <button onClick={() => setShowProgramme(!showProgramme)}>
            The experience <ArrowUpRight size={12} />
          </button>
        </nav>
        <div className={styles.launchCopy}>
          <span>LESS NOISE. MORE POSSIBILITY.</span>
          <h3>
            Step outside.
            <br />
            <em>Find your next idea.</em>
          </h3>
          <p>
            A little distance from the everyday. A little room for what comes
            next.
          </p>
          <button
            onClick={() => setShowProgramme(!showProgramme)}
            className={styles.demoButton}
          >
            {showProgramme ? "Hide programme" : "Explore the programme"}
            <ArrowDown size={14} />
          </button>
        </div>
        <span className={styles.launchLabel}>A CREATIVE RETREAT CONCEPT</span>
      </div>
      {showProgramme && (
        <div className={styles.programme}>
          <span>MAKE SPACE FOR SOMETHING NEW</span>
          <h4>Choose your kind of reset.</h4>
          <div>
            {["Creative reset", "Trail & reflect", "Slow mornings"].map(
              (name) => (
                <button
                  key={name}
                  aria-pressed={session === name}
                  onClick={() => setSession(name)}
                >
                  {name}
                  {session === name && <Check size={13} />}
                </button>
              ),
            )}
          </div>
          <p role="status">
            {session === "Creative reset"
              ? "A guided idea session with time to sketch, write and explore a new direction."
              : session === "Trail & reflect"
                ? "A gentle walking session followed by quiet reflection and shared conversation."
                : "An unhurried start with journaling, mindful movement and room to think."}
          </p>
        </div>
      )}
      <div className={styles.demoFooter}>
        <span>Disconnect to reconnect.</span>
        <span>Explore / Create / Reset</span>
      </div>
    </div>
  );
}

function JournalDemo() {
  const [category, setCategory] = useState("Spaces");
  const [reading, setReading] = useState(false);
  const stories = {
    Spaces: {
      image: "journal",
      title: "Spaces that make room for better ideas.",
      copy: "Good workspaces begin with how people feel. Natural light, an intuitive layout and places to pause can turn an ordinary room into somewhere people want to spend time.",
      tag: "DESIGN NOTES / 4 MIN READ",
    },
    Living: {
      image: "studio",
      title: "The quiet art of feeling at home.",
      copy: "A home takes shape through the things we choose to live with. Honest materials, familiar objects and a little space to breathe can make the everyday feel more considered.",
      tag: "SLOW LIVING / 3 MIN READ",
    },
    Outdoors: {
      image: "retreat",
      title: "A fresh perspective is closer than you think.",
      copy: "Stepping outside changes the scale of a day. A walk, a different view and a moment away from the screen can create room for the next good idea.",
      tag: "FRESH PERSPECTIVES / 5 MIN READ",
    },
  };
  const story = stories[category as keyof typeof stories];
  return (
    <div className={styles.journal}>
      <nav className={styles.demoNav} aria-label="Sample journal navigation">
        <strong>
          the edit<span>®</span>
        </strong>
        <span>Ideas for a considered life.</span>
      </nav>
      <div className={styles.journalHeading}>
        <h3>
          A little inspiration.
          <br />
          <em>A fresh point of view.</em>
        </h3>
        <div role="group" aria-label="Sample article categories">
          {Object.keys(stories).map((name) => (
            <button
              key={name}
              aria-pressed={category === name}
              onClick={() => {
                setCategory(name);
                setReading(false);
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <article className={styles.article}>
        <div className={styles.articlePhoto}>
          <img
            src={`${imagePath}${story.image}.webp`}
            alt={`${category} editorial feature`}
            width="1400"
            height="935"
            loading="lazy"
          />
        </div>
        <div>
          <span>{story.tag}</span>
          <h4>{story.title}</h4>
          {reading && <p>{story.copy}</p>}
          <button
            className={styles.articleLink}
            onClick={() => setReading(!reading)}
          >
            {reading ? "Close article" : "Read the story"}
            <ArrowRight size={15} />
          </button>
        </div>
      </article>
      <div className={styles.demoFooter}>
        <span>Stories worth slowing down for.</span>
        <span>Independent perspectives.</span>
      </div>
    </div>
  );
}

const demoComponents = [StudioDemo, StoreDemo, LaunchDemo, JournalDemo];

export default function WebsiteShowcase({
  type,
  compact = false,
}: {
  type?: number;
  compact?: boolean;
}) {
  const [activeType, setActiveType] = useState(0);
  const [mobile, setMobile] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [roomy, setRoomy] = useState(false);
  const kind = type ?? activeType;
  const Demo = demoComponents[kind];
  function tiltPreview(event: PointerEvent<HTMLDivElement>) {
    if (!compact || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
    const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--tilt-x", `${vertical * -5}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${horizontal * 5}deg`);
  }
  return (
    <div
      className={`${styles.showcase} ${compact ? styles.compact : ""} ${roomy ? styles.roomy : ""}`}
    >
      {type === undefined && (
        <div
          className={styles.typePicker}
          role="group"
          aria-label="Hero website concepts"
        >
          {demoNames.map((name, index) => (
            <button
              key={name}
              onClick={() => setActiveType(index)}
              aria-pressed={kind === index}
            >
              {name}
            </button>
          ))}
        </div>
      )}
      <div
        className={styles.browser}
        onPointerMove={tiltPreview}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty("--tilt-x", "0deg");
          event.currentTarget.style.setProperty("--tilt-y", "0deg");
        }}
      >
        <div className={styles.chrome}>
          <div className={styles.chromeDots} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>{domains[kind]}</span>
          <div>
            <button
              aria-label="Reset sample website"
              onClick={() => setResetKey(resetKey + 1)}
            >
              <RotateCcw size={13} />
            </button>
            <button
              aria-label={
                roomy ? "Compact sample viewport" : "Enlarge sample viewport"
              }
              aria-pressed={roomy}
              onClick={() => setRoomy(!roomy)}
            >
              <Maximize2 size={13} />
            </button>
          </div>
        </div>
        <div
          className={`${styles.viewport} ${mobile ? styles.phoneViewport : ""}`}
        >
          <div className={styles.demoContainer} key={`${kind}-${resetKey}`}>
            <Demo />
          </div>
        </div>
      </div>
      <div className={styles.showcaseControls}>
        <span>
          <span className={styles.liveDot} /> Live concept{" "}
          <span className={styles.controlHint}>· try the buttons</span>
        </span>
        <div
          role="group"
          aria-label={
            compact ? "Hero preview device" : "Website preview device"
          }
        >
          <button
            aria-label={compact ? "Hero desktop preview" : "Desktop preview"}
            aria-pressed={!mobile}
            onClick={() => setMobile(false)}
          >
            <Monitor size={15} />
          </button>
          <button
            aria-label={compact ? "Hero phone preview" : "Phone preview"}
            aria-pressed={mobile}
            onClick={() => setMobile(true)}
          >
            <Smartphone size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}

export function TechnologyStack() {
  const [selected, setSelected] = useState(3);
  const technology = technologies[selected];
  return (
    <section className={styles.techSection} aria-labelledby="web-technologies">
      <div className={styles.techContainer}>
        <div className={styles.techHeading}>
          <div>
            <span>THE TOOLS BEHIND THE EXPERIENCE</span>
            <h2 id="web-technologies">
              The right foundation.
              <br />
              <em>For your next chapter.</em>
            </h2>
          </div>
          <p>
            From a content-led website to a custom build, we choose the tools
            around what your business needs.
          </p>
        </div>
        <div
          className={styles.techGrid}
          role="group"
          aria-label="Explore web technologies"
        >
          {technologies.map((item, index) => (
            <button
              key={item.name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <span>
                <img
                  src={`/icons/web-development/${item.logo}.svg`}
                  alt=""
                  width="38"
                  height="38"
                  loading="lazy"
                />
              </span>
              <strong>{item.name}</strong>
              <ArrowUpRight size={14} />
            </button>
          ))}
        </div>
        <div className={styles.techDetail} aria-live="polite">
          <span>
            <Code2 size={20} />
            {technology.category}
          </span>
          <p>
            <strong>{technology.name}</strong> · {technology.description}
          </p>
          <Sparkles size={19} />
        </div>
      </div>
    </section>
  );
}
