"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  MoveUpRight,
  AudioLines,
  Pause,
  Play,
} from "lucide-react";
import { company, services } from "@/lib/studio-content";
import { Icon } from "./ui";
import { AnimatedIcon, type IconName } from "./animated-icon";
import HeaderRace from "./header-race";
import PalettePicker from "./palette-picker";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  // Static hosts can append a trailing slash to a prerendered route.
  const pathname = usePathname().replace(/\/+$/, "") || "/";
  const [menu, setMenu] = useState(false);
  const [expertise, setExpertise] = useState(false);
  const [motion, setMotion] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const expertiseToggle = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let saved: string | null = null;
    try { saved = localStorage.getItem("studio-motion"); } catch {}
    const on = saved
      ? saved === "on"
      : !matchMedia("(prefers-reduced-motion: reduce)").matches;
    setMotion(on);
    document.documentElement.dataset.motion = on ? "on" : "off";
    const scroll = () => {
      setScrolled(scrollY > 25);
      const h = document.documentElement.scrollHeight - innerHeight;
      document.documentElement.style.setProperty(
        "--scroll-progress",
        `${h > 0 ? (scrollY / h) * 100 : 0}%`,
      );
    };
    scroll();
    addEventListener("scroll", scroll, { passive: true });
    return () => removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    setMenu(false);
    setExpertise(false);
    document.documentElement.dataset.pageReady = "true";
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menu]);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    const resetNavigation = () => {
      if (desktop.matches) { setMenu(false); setExpertise(false); }
    };
    desktop.addEventListener("change", resetNavigation);
    return () => desktop.removeEventListener("change", resetNavigation);
  }, []);
  useEffect(() => {
    if (!menu) return;
    const links = () => Array.from(mobileMenuRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") || []);
    links()[0]?.focus();
    const keepFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = [menuToggleRef.current, ...links()].filter(Boolean) as HTMLElement[];
      const first = controls[0], last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    };
    document.addEventListener("keydown", keepFocus);
    return () => document.removeEventListener("keydown", keepFocus);
  }, [menu]);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        setExpertise(false);
        if (menu) menuToggleRef.current?.focus();
        else if (expertise) expertiseToggle.current?.focus();
      }
    };
    const outside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node))
        setExpertise(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menu, expertise]);
  const toggleMotion = () => {
    const next = !motion;
    setMotion(next);
    try { localStorage.setItem("studio-motion", next ? "on" : "off"); } catch {}
    document.documentElement.dataset.motion = next ? "on" : "off";
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav ref={navRef} className="nav-inner" aria-label="Main navigation">
          <div className="studio-signature">
            <Link href="/" className="wordmark" aria-label={`${company.name} home`}>
              <span className="menu-face">
                <span className="brand-symbol">
                  <i />
                  <i />
                  <i />
                </span>
                {company.name}
                <span className="brand-period">.</span>
              </span>
            </Link>
          </div>
          <div className="desktop-nav">
            <Link aria-current={pathname === "/" ? "page" : undefined} className={pathname === "/" ? "active" : ""} href="/">
              <span className="menu-face">
                <AnimatedIcon name="home" size={16} />
                Home
              </span>
            </Link>
            <div className="nav-dropdown">
              <button
                ref={expertiseToggle}
                className={pathname.startsWith("/services") ? "active" : ""}
                onClick={() => setExpertise(!expertise)}
                aria-expanded={expertise}
                aria-controls="expertise-menu"
              >
                <span className="menu-face">
                  <AnimatedIcon name="layers" size={16} />
                  Expertise
                  <ChevronDown size={13} className={expertise ? "rotate" : ""} />
                </span>
              </button>
              {expertise && (
                <div className="expertise-menu" id="expertise-menu">
                  <div className="dropdown-top">
                    <span>WHAT WE DO</span>
                    <Link href="/services" onClick={() => setExpertise(false)}>
                      Explore all <ArrowUpRight size={14} />
                    </Link>
                  </div>
                  {services.map((s) => (
                    <Link prefetch={false} href={`/services/${s.slug}`} key={s.slug} aria-current={pathname === `/services/${s.slug}` ? "page" : undefined} onClick={() => { setExpertise(false); setMenu(false); }}>
                      <span style={{ color: s.accent }}>
                        <Icon name={s.icon} size={21} />
                      </span>
                      <div>
                        <b>{s.name}</b>
                        <small>{s.short}</small>
                      </div>
                      <ArrowUpRight size={16} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link
              className={pathname.startsWith("/work") ? "active" : ""}
              href="/work"
            >
              <span className="menu-face">
                <AnimatedIcon name="work" size={16} />
                Our work
              </span>
            </Link>
            <Link
              className={pathname === "/about" ? "active" : ""}
              href="/about"
            >
              <span className="menu-face">
                <AnimatedIcon name="studio" size={16} />
                The studio
              </span>
            </Link>
            <Link
              className={pathname === "/process" ? "active" : ""}
              href="/process"
            >
              <span className="menu-face">
                <AnimatedIcon name="process" size={16} />
                Our approach
              </span>
            </Link>
          </div>
          <div className="nav-right">
            <Link href="/contact" className="nav-contact">
              <span className="menu-face">
                <AnimatedIcon name="contact" size={17} />
                Let’s talk <ArrowUpRight size={16} />
              </span>
            </Link>
            <button
              ref={menuToggleRef}
              className="menu-toggle"
              onClick={() => setMenu(!menu)}
              aria-label={menu ? "Close menu" : "Open menu"}
              aria-expanded={menu}
              aria-controls="mobile-navigation"
            >
              <span className="menu-face">
                <AnimatedIcon name={menu ? "close" : "menu"} size={23} />
              </span>
            </button>
          </div>
        </nav>
        <HeaderRace motion={motion} paused={menu || expertise} />
      </header>
      {menu && (
        <div ref={mobileMenuRef} id="mobile-navigation" className="mobile-menu" role="navigation" aria-label="Mobile navigation">
          <span className="eyebrow">FIND YOUR NEXT CHAPTER</span>
          {[
            ["Home", "/"],
            ["Expertise", "/services"],
            ["Our work", "/work"],
            ["The studio", "/about"],
            ["Our approach", "/process"],
            ["Let’s talk", "/contact"],
          ].map(([l, h], i) => (
            <Link key={h} href={h} aria-current={pathname === h ? "page" : undefined} onClick={() => setMenu(false)}>
              <span className="mobile-nav-icon"><AnimatedIcon name={(["home", "layers", "work", "studio", "process", "contact"] as IconName[])[i]} size={23} /></span>
              {l}
              <AnimatedIcon name="arrow" />
            </Link>
          ))}
          <div className="mobile-service-links">
            {services.map((s) => (
              <Link prefetch={false} href={`/services/${s.slug}`} key={s.slug} aria-current={pathname === `/services/${s.slug}` ? "page" : undefined} onClick={() => { setExpertise(false); setMenu(false); }}>
                <Icon name={s.icon} size={16} />
                {s.name}
                <ArrowUpRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      )}
      <main id="main" className="main-content" tabIndex={-1} inert={menu} key={pathname}>
        {children}
      </main>
      {pathname !== "/contact" && (
        <section className="footer-cta section-wrap" inert={menu}>
          <div className="cta-top">
            <span className="eyebrow">
              <span className="status-dot" />
              EVERY GREAT THING STARTS WITH A CONVERSATION
            </span>
            <span className="tiny-caption">YOUR NEXT CHAPTER /</span>
          </div>
          <Link href="/contact" className="cta-link">
            <h2>
              Have a good idea?
              <br />
              <span>Let’s make it happen.</span>
            </h2>
            <span className="cta-circle">
              <AnimatedIcon name="arrow" />
            </span>
          </Link>
        </section>
      )}
      <footer className="site-footer" inert={menu}>
        <div className="section-wrap">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link href="/" className="wordmark">
                <span className="brand-symbol">
                  <i />
                  <i />
                  <i />
                </span>
                {company.name}
                <span className="brand-period">.</span>
              </Link>
              <p>
                Strategy. Design. Technology.
                <br />A little different. A lot of possibility.
              </p>
            </div>
            <div>
              <span className="footer-heading">EXPLORE</span>
              <Link href="/about"><AnimatedIcon name="studio" size={14} />The studio</Link>
              <Link href="/work"><AnimatedIcon name="work" size={14} />Our work</Link>
              <Link href="/process"><AnimatedIcon name="process" size={14} />Our approach</Link>
              <Link href="/faq"><AnimatedIcon name="contact" size={14} />Good questions</Link>
            </div>
            <div>
              <span className="footer-heading">OUR EXPERTISE</span>
              {services.map((s) => (
                <Link prefetch={false} key={s.slug} href={`/services/${s.slug}`}>
                  <Icon name={s.icon} size={14} />
                  {s.name}
                </Link>
              ))}
            </div>
            <div>
              <span className="footer-heading">LET’S CONNECT</span>
              <Link className="footer-contact" href="/contact">
                Start something good
                <AnimatedIcon name="arrow" size={16} />
              </Link>
              <p>
                Bring your idea.
                <br />
                We’ll bring the possibilities.
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 {company.name}. Made with intention.</span>
            <span className="footer-tagline">
              INDEPENDENT THINKING. CONNECTED EXPERIENCES.
            </span>
            <button
              className="motion-toggle"
              aria-pressed={motion}
              onClick={toggleMotion}
            >
              {motion ? <AudioLines size={15} /> : <Pause size={14} />}Motion{" "}
              {motion ? "on" : "off"}
            </button>
          </div>
        </div>
      </footer>
      <PalettePicker />
    </>
  );
}
