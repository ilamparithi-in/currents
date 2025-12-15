"use client";

import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Tronicals", href: "#tronicals" },
];

const spotlightCards = [
  {
    title: "Workshops",
    description:
      "Hands-on labs covering circuit design, rapid prototyping, and embedded firmware essentials.",
    accent: "#38f0ff",
  },
  {
    title: "Showcase",
    description:
      "Student-built hardware demos, interactive art, and proof-of-concept experiments on display.",
    accent: "#a288ff",
  },
  {
    title: "Mentors",
    description:
      "Industry experts and alumni guiding teams through design reviews and pitch polish sessions.",
    accent: "#ffb347",
  },
];

const circuitLines = [
  { top: "8%", left: "5%", width: "120px", delay: "0s", duration: "16s" },
  { top: "20%", left: "30%", width: "80px", delay: "3s", duration: "18s" },
  { top: "65%", left: "15%", width: "150px", delay: "6s", duration: "17s" },
  { top: "40%", left: "55%", width: "110px", delay: "1s", duration: "15s" },
  { top: "75%", left: "70%", width: "90px", delay: "4s", duration: "19s" },
  { top: "30%", left: "82%", width: "130px", delay: "7s", duration: "16s" },
];

const circuitNodes = [
  { top: "12%", left: "18%", delay: "0s" },
  { top: "35%", left: "8%", delay: "2s" },
  { top: "58%", left: "28%", delay: "4s" },
  { top: "25%", left: "48%", delay: "1s" },
  { top: "70%", left: "52%", delay: "3s" },
  { top: "18%", left: "72%", delay: "5s" },
  { top: "60%", left: "82%", delay: "6s" },
  { top: "80%", left: "38%", delay: "7s" },
];

const sectionBaseClasses =
  "section-panel min-w-full snap-start px-6 pb-16 pt-28 sm:pt-24 md:px-16 md:py-16 lg:px-24";

function CircuitField() {
  return (
    <div className="circuit-field" aria-hidden>
      {circuitLines.map((line, index) => (
        <span
          key={`line-${index}`}
          className="circuit-line"
          style={{
            top: line.top,
            left: line.left,
            width: line.width,
            animationDelay: line.delay,
            animationDuration: line.duration,
          }}
        />
      ))}
      {circuitNodes.map((node, index) => (
        <span
          key={`node-${index}`}
          className="circuit-node"
          style={{
            top: node.top,
            left: node.left,
            animationDelay: node.delay,
          }}
        />
      ))}
    </div>
  );
}

function LogoBadge({ className = "" }) {
  return (
    <div
      className={`logo-badge pointer-events-auto select-none ${className}`}
      aria-label="Currents logo placeholder"
    >
      <span className="logo-image-slot" />
    </div>
  );
}

export default function Home() {
  const mainRef = useRef(null);
  const navScrollRef = useRef(null);
  const highlightRef = useRef(null);
  const navItemRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    const handleScroll = () => {
      const sectionWidth = main.clientWidth || 1;
      const progress = main.scrollLeft / sectionWidth;
      const nextIndex = Math.min(
        navItems.length - 1,
        Math.max(0, Math.round(progress))
      );
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
    };

    main.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => main.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const highlight = highlightRef.current;
    const currentItem = navItemRefs.current[activeIndex];
    const container = navScrollRef.current;
    if (!highlight || !currentItem || !container) return;

    const updatePosition = () => {
      const offset = currentItem.offsetLeft - container.scrollLeft;
      highlight.style.width = `${currentItem.offsetWidth}px`;
      highlight.style.transform = `translateX(${offset}px)`;
      highlight.style.opacity = "1";
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    container.addEventListener("scroll", updatePosition, { passive: true });
    return () => {
      window.removeEventListener("resize", updatePosition);
      container.removeEventListener("scroll", updatePosition);
    };
  }, [activeIndex]);

  useEffect(() => {
    const container = navScrollRef.current;
    const currentItem = navItemRefs.current[activeIndex];
    if (!container || !currentItem) return;
    const containerRect = container.getBoundingClientRect();
    const itemRect = currentItem.getBoundingClientRect();

    if (itemRect.left < containerRect.left || itemRect.right > containerRect.right) {
      currentItem.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeIndex]);

  const handleNavClick = (event, index) => {
    event.preventDefault();
    const section = mainRef.current?.querySelector(navItems[index].href);
    section?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    setActiveIndex(index);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#040611] text-white">
      <CircuitField />
      <main
        ref={mainRef}
        className="relative flex min-h-screen snap-x snap-mandatory overflow-x-auto scroll-smooth pb-40 hide-scrollbar"
      >
        <section id="home" className={`${sectionBaseClasses} home-panel`}>
          <div className="flex min-h-[calc(100svh-190px)] flex-col justify-between gap-8 lg:min-h-[calc(100vh-240px)] lg:flex-row lg:items-end lg:justify-end">
            <div className="flex-1 space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Symposium Series
              </p>
              <div className="space-y-4">
                <h1 className="text-5xl font-semibold tracking-tight text-white md:text-6xl lg:text-7xl">
                  Currents &#39;26
                </h1>
                <p className="text-xl text-slate-200 md:text-2xl">
                  Empowering innovation through electronic mastery
                </p>
              </div>
              <p className="max-w-2xl text-base text-slate-300 md:text-lg">
                Join the flagship electronics conclave designed for builders, tinkerers,
                and bold thinkers. Navigate immersive labs, rapid-fire showcases, and
                curated mentor sessions engineered to accelerate your next breakthrough.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <a
                href="#about"
                className="flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white transition hover:border-white hover:bg-white/10"
              >
                About Us
              </a>
              <a
                href="#events"
                className="flex items-center justify-center rounded-full bg-cyan-400/90 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-black transition hover:bg-cyan-300"
              >
                Browse Events
              </a>
            </div>
          </div>
        </section>

        <section id="about" className={sectionBaseClasses}>
          <div className="flex h-full flex-col justify-between gap-12 md:flex-row">
            <div className="max-w-xl space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                About Currents
              </p>
              <h2 className="text-4xl font-semibold text-white md:text-5xl">
                We orchestrate experiences that power imagination.
              </h2>
              <p className="text-base text-slate-300 md:text-lg">
                Currents &#39;26 is curated by the Electronics Innovation Council to celebrate
                cross-disciplinary hardware, firmware, and design talent. We build a
                sandbox where ambitious teams collide, co-create, and launch bold ideas
                that reshape how people interact with technology.
              </p>
              <div className="grid grid-cols-2 gap-6 text-sm text-slate-200 md:text-base">
                <div>
                  <p className="text-4xl font-semibold text-cyan-300">72+</p>
                  <p className="text-slate-400">Universities represented</p>
                </div>
                <div>
                  <p className="text-4xl font-semibold text-amber-200">1400+</p>
                  <p className="text-slate-400">Participants on-site</p>
                </div>
                <div>
                  <p className="text-4xl font-semibold text-fuchsia-200">36</p>
                  <p className="text-slate-400">Mentor hours scheduled</p>
                </div>
                <div>
                  <p className="text-4xl font-semibold text-emerald-200">120</p>
                  <p className="text-slate-400">Prototype demos</p>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-end space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
              <h3 className="text-lg font-semibold uppercase tracking-[0.2em] text-slate-200">
                Highlights
              </h3>
              <ul className="space-y-4 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-cyan-400" />
                  Analog revival labs exploring tactile human-device interfaces.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-amber-300" />
                  Cross-campus hack tracks with lightning mentor reviews.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-fuchsia-300" />
                  Open gallery night showcasing Tronicals installations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="events" className={sectionBaseClasses}>
          <div className="flex h-full flex-col gap-12">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Browse events
              </p>
              <h2 className="text-4xl font-semibold text-white md:text-5xl">
                Pick your current.
              </h2>
            </div>
            <div className="grid flex-1 gap-6 md:grid-cols-3">
              {spotlightCards.map((card) => (
                <article
                  key={card.title}
                  className="rounded-3xl border border-white/5 bg-white/5 p-6 text-slate-200 shadow-[0_10px_60px_rgba(5,6,17,0.6)] backdrop-blur"
                >
                  <div
                    className="mb-4 h-1 w-12 rounded-full"
                    style={{ background: card.accent }}
                  />
                  <h3 className="text-2xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed">{card.description}</p>
                </article>
              ))}
            </div>
            <div className="text-sm text-slate-400">
              Scroll right to dive into Tronicals and explore the full circuit art showcase.
            </div>
          </div>
        </section>

        <section id="tronicals" className={sectionBaseClasses}>
          <div className="flex h-full flex-col gap-10 md:flex-row">
            <div className="flex-1 space-y-6">
              <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                Tronicals
              </p>
              <h2 className="text-4xl font-semibold text-white md:text-5xl">
                Living circuits, kinetic art, and sonic lightscapes.
              </h2>
              <p className="text-base text-slate-300 md:text-lg">
                The Tronicals pavilion is an immersive playground where circuitry meets
                storytelling. Teams bend light, motion, and sound into responsive
                sculptures that pulse with the energy of the crowd.
              </p>
              <div className="space-y-4 text-sm text-slate-200">
                <p>Featured experiences:</p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    Modular synth garden with AI-guided patch routing.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-amber-300" />
                    Projection-mapped PCB murals reacting to audience gestures.
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-fuchsia-300" />
                    Collaborative circuit weaving wall for first-time makers.
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex flex-1 flex-col justify-end rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/0 p-8 backdrop-blur">
              <h3 className="text-lg font-semibold uppercase tracking-[0.3em] text-slate-200">
                Residency Slots
              </h3>
              <div className="mt-6 grid grid-cols-2 gap-4 text-slate-100">
                <div className="rounded-2xl border border-white/10 p-4 text-center">
                  <p className="text-3xl font-semibold text-cyan-200">08</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Visual labs
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 p-4 text-center">
                  <p className="text-3xl font-semibold text-amber-200">05</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Sonic pods
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 p-4 text-center">
                  <p className="text-3xl font-semibold text-fuchsia-200">12</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Micro residencies
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 p-4 text-center">
                  <p className="text-3xl font-semibold text-emerald-200">24</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    Open benches
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="floating-nav">
        <div className="floating-nav-inner">
          <LogoBadge />
          <nav className="flex-1 min-w-[220px] max-w-[520px] rounded-full border border-white/20 bg-white/10 px-4 py-2 shadow-[0_20px_60px_rgba(3,5,17,0.65)] backdrop-blur">
            <div
              ref={navScrollRef}
              className="nav-scroll hide-scrollbar"
              role="tablist"
              aria-label="Primary sections"
            >
              <span ref={highlightRef} className="nav-highlight" aria-hidden />
              <ul className="relative z-10 flex flex-nowrap items-center gap-4 text-sm font-semibold uppercase tracking-[0.2em] text-slate-200">
                {navItems.map((item, index) => (
                  <li key={item.href}>
                    <a
                      ref={(el) => (navItemRefs.current[index] = el)}
                      href={item.href}
                      className={`nav-link ${activeIndex === index ? "text-white" : ""}`}
                      onClick={(event) => handleNavClick(event, index)}
                      aria-current={activeIndex === index ? "page" : undefined}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}
