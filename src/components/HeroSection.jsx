import React, { useEffect, useState } from "react";
import { Code2, Film, MapPin, ArrowDown } from "lucide-react";

const ROLES = ["Full-Stack Developer", "Video Editor", "Content Creator", "MCA Student"];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setTimeout(() => setMounted(true), 100); }, []);

  /* Typewriter effect */
  useEffect(() => {
    const current = ROLES[roleIdx];
    let timeout;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 70);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="hero" className="hero">
      {/* Animated background grid */}
      <div className="hero-grid-bg" aria-hidden="true" />
      {/* Floating glow orbs */}
      <div className="glow-orb glow-orb-1" aria-hidden="true" />
      <div className="glow-orb glow-orb-2" aria-hidden="true" />

      <div className={`hero-content ${mounted ? "hero-mounted" : ""}`}>
        <div className="hero-text">
          <div className="hero-eyebrow mono hero-anim-1">
            <span className="eyebrow-dot" />
            Portfolio Reel · Bengaluru · 2026
          </div>

          <h1 className="display hero-anim-2">
            <span className="hero-name-line">Shashank</span>
            <br />
            <span className="hero-name-line hero-name-accent">M Kodiya</span>
          </h1>

          {/* Typewriter role */}
          <div className="hero-typewriter hero-anim-3">
            <span className="typewriter-text">{displayed}</span>
            <span className="typewriter-cursor" aria-hidden="true">|</span>
          </div>

          <div className="hero-role hero-anim-4">
            <span className="role-chip dev-c"><Code2 size={16} /> Full-Stack Developer</span>
            <span className="role-divider">/</span>
            <span className="role-chip creator-c"><Film size={16} /> Video Editor &amp; Content Creator</span>
          </div>

          <div className="hero-loc hero-anim-5">
            <MapPin size={14} />
            <span>Bengaluru, India</span>
            <span className="loc-sep">·</span>
            <span>MCA Student, BMSIT&amp;M</span>
          </div>

          <div className="hero-cta hero-anim-6">
            <a href="#projects" className="cta-btn cta-primary" onClick={e => { e.preventDefault(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}>
              View Projects
            </a>
            <a href="#contact" className="cta-btn cta-secondary" onClick={e => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}>
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero-image hero-anim-2">
          <div className="hero-img-frame">
            <img src="/shashank_profile.jpg" alt="Shashank M Kodiya" />
            <div className="hero-img-overlay" aria-hidden="true" />
          </div>
          <div className="hero-img-badge">
            <span className="badge-dot" />
            <span className="mono">Available for work</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint hero-anim-6" aria-hidden="true">
        <ArrowDown size={14} />
        <span className="mono">scroll</span>
      </div>
    </section>
  );
}
