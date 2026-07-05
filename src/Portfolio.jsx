import React, { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import EducationSection from "./components/EducationSection";
import ExtrasSection from "./components/ExtrasSection";
import ContactSection from "./components/ContactSection";
import ScrubberNav from "./components/ScrubberNav";
import { SECTIONS } from "./components/PortfolioData";

export default function Portfolio() {
  const [active, setActive] = useState("hero");
  const [skillTab, setSkillTab] = useState("dev");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    SECTIONS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="reel-root">
      <style>{`
        .reel-root {
          --bg: #0b0b0d;
          --panel: #151417;
          --panel-2: #1c1b1f;
          --line: #2b2a2e;
          --text: #ece7dd;
          --text-dim: #948f86;
          --dev: #6fe7c8;
          --creator: #f2a65a;
          font-family: 'Inter', -apple-system, sans-serif;
          background: var(--bg);
          color: var(--text);
          min-height: 100vh;
          position: relative;
        }
        .reel-root * { box-sizing: border-box; }
        .reel-root :focus-visible {
          outline: 2px solid var(--creator);
          outline-offset: 3px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        .display { font-family: 'Bebas Neue', 'Inter', sans-serif; letter-spacing: 0.02em; }
        .mono { font-family: 'JetBrains Mono', monospace; }

        /* ---- timeline scrubber nav ---- */
        .scrubber {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(11,11,13,0.9);
          backdrop-filter: blur(6px);
          border-bottom: 1px solid var(--line);
          padding: 10px clamp(16px, 4vw, 40px);
          display: flex;
          align-items: center;
          gap: clamp(6px, 2vw, 18px);
          overflow-x: auto;
        }
        .scrub-track {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          gap: clamp(10px, 3vw, 28px);
        }
        .scrub-line {
          position: absolute;
          left: 0; right: 0; top: 50%;
          height: 1px;
          background: var(--line);
          transform: translateY(-50%);
          z-index: 0;
        }
        .scrub-mark {
          position: relative;
          z-index: 1;
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 5px;
          padding: 4px 2px;
          color: var(--text-dim);
          white-space: nowrap;
        }
        .scrub-dot {
          width: 8px; height: 8px; border-radius: 50%;
          background: var(--line);
          border: 1px solid var(--text-dim);
          transition: background 0.25s, border-color 0.25s, transform 0.25s;
        }
        .scrub-mark.on .scrub-dot {
          background: var(--creator);
          border-color: var(--creator);
          transform: scale(1.3);
        }
        .scrub-mark .code-label {
          font-size: 9px;
          letter-spacing: 0.04em;
          display: none;
        }
        .scrub-mark .text-label {
          font-size: 10px;
          letter-spacing: 0.08em;
        }
        .scrub-mark.on .text-label { color: var(--text); }
        @media (min-width: 720px) {
          .scrub-mark .code-label { display: block; }
        }
        .playhead-code {
          font-size: 11px;
          color: var(--creator);
          flex-shrink: 0;
          min-width: 78px;
        }

        section { padding: clamp(60px, 10vw, 120px) clamp(20px, 6vw, 80px); }

        /* ---- hero ---- */
        .hero {
          min-height: 88vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-bottom: 1px solid var(--line);
          position: relative;
        }
        .hero-eyebrow {
          font-size: 12px;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.25em;
          margin-bottom: 18px;
        }
        .hero h1 {
          font-size: clamp(56px, 12vw, 148px);
          line-height: 0.92;
          margin: 0;
          text-transform: uppercase;
        }
        .hero-role {
          margin-top: 22px;
          font-size: clamp(15px, 2vw, 20px);
          color: var(--text-dim);
          display: flex;
          flex-wrap: wrap;
          gap: 10px 22px;
          align-items: center;
        }
        .role-chip { display: inline-flex; align-items: center; gap: 8px; }
        .role-chip.dev-c { color: var(--dev); }
        .role-chip.creator-c { color: var(--creator); }
        .hero-loc {
          margin-top: 40px;
          display: flex;
          align-items: center;
          gap: 8px;
          color: var(--text-dim);
          font-size: 13px;
        }

        h2.section-title {
          font-size: clamp(34px, 6vw, 56px);
          text-transform: uppercase;
          margin: 0 0 44px 0;
          display: flex;
          align-items: baseline;
          gap: 14px;
        }
        h2.section-title .num {
          font-size: 15px;
          color: var(--text-dim);
          font-family: 'JetBrains Mono', monospace;
        }

        /* ---- about ---- */
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          border: 1px solid var(--line);
        }
        .about-col {
          padding: 34px;
          position: relative;
        }
        .about-col + .about-col { border-left: 1px solid var(--line); }
        .about-col .tag {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          margin-bottom: 14px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .about-col.dev .tag { color: var(--dev); }
        .about-col.creator .tag { color: var(--creator); }
        .about-col p { color: var(--text-dim); line-height: 1.7; font-size: 15px; }
        @media (max-width: 720px) {
          .about-grid { grid-template-columns: 1fr; }
          .about-col + .about-col { border-left: none; border-top: 1px solid var(--line); }
        }

        /* ---- skills ---- */
        .tab-row { display: flex; gap: 10px; margin-bottom: 34px; }
        .tab-btn {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 10px 18px;
          background: transparent;
          border: 1px solid var(--line);
          color: var(--text-dim);
          cursor: pointer;
          transition: all 0.2s;
        }
        .tab-btn.active.dev { color: var(--dev); border-color: var(--dev); }
        .tab-btn.active.creator { color: var(--creator); border-color: var(--creator); }
        .skill-groups {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 26px;
        }
        .skill-group-title {
          font-size: 12px;
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 14px;
        }
        .chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .chip {
          border: 1px solid var(--line);
          padding: 6px 12px;
          font-size: 13px;
          color: var(--text);
          background: var(--panel);
        }

        /* ---- projects ---- */
        .project-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1px;
          background: var(--line);
          border: 1px solid var(--line);
        }
        .project-card {
          background: var(--panel);
          padding: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .project-card .p-tag {
          font-size: 11px;
          color: var(--creator);
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .project-card h3 { margin: 0; font-size: 19px; font-weight: 600; }
        .project-card p { margin: 0; color: var(--text-dim); font-size: 14px; line-height: 1.6; flex: 1; }
        .tech-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .tech-pill {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          color: var(--dev);
          border: 1px solid var(--line);
          padding: 3px 9px;
        }

        /* ---- education timeline ---- */
        .edu-list { border-left: 1px solid var(--line); margin-left: 6px; }
        .edu-item { position: relative; padding: 0 0 34px 28px; }
        .edu-item:last-child { padding-bottom: 0; }
        .edu-item::before {
          content: "";
          position: absolute;
          left: -5px; top: 4px;
          width: 9px; height: 9px;
          border-radius: 50%;
          background: var(--dev);
        }
        .edu-year { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--dev); margin-bottom: 6px; }
        .edu-school { font-size: 18px; font-weight: 600; }
        .edu-detail { color: var(--text-dim); font-size: 14px; margin-top: 4px; }

        /* ---- extras ---- */
        .extras-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
        .extras-card {
          border: 1px solid var(--line);
          padding: 24px;
          display: flex;
          gap: 14px;
          align-items: flex-start;
        }
        .extras-card h4 { margin: 0 0 6px 0; font-size: 15px; }
        .extras-card p { margin: 0; color: var(--text-dim); font-size: 13px; }
        @media (max-width: 600px) { .extras-grid { grid-template-columns: 1fr; } }

        /* ---- contact ---- */
        .contact-wrap { border-top: 1px solid var(--line); text-align: center; }
        .contact-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-top: 30px; }
        .clink {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 1px solid var(--line);
          padding: 10px 18px;
          color: var(--text);
          text-decoration: none;
          font-size: 13px;
          transition: border-color 0.2s, color 0.2s;
        }
        .clink:hover { border-color: var(--creator); color: var(--creator); }
        .foot-note { margin-top: 50px; font-size: 12px; color: var(--text-dim); }

        @media (prefers-reduced-motion: reduce) {
          * { transition: none !important; }
        }
      `}</style>

      <ScrubberNav active={active} onNavigate={scrollTo} />
      <HeroSection />
      <AboutSection />
      <SkillsSection skillTab={skillTab} onTabChange={setSkillTab} />
      <ProjectsSection />
      <EducationSection />
      <ExtrasSection />
      <ContactSection />
    </div>
  );
}
