import React from "react";
import { Code2, Film, MapPin } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-eyebrow mono">Portfolio Reel · Bengaluru</div>
          <h1 className="display">
            Shashank<br />M Kodiya
          </h1>
          <div className="hero-role">
            <span className="role-chip dev-c"><Code2 size={16} /> Full-Stack Developer</span>
            <span style={{ color: "var(--line)" }}>/</span>
            <span className="role-chip creator-c"><Film size={16} /> Video Editor &amp; Content Creator</span>
          </div>
          <div className="hero-loc"><MapPin size={14} /> Bengaluru, India · MCA Student, BMSIT&amp;M</div>
        </div>
        <div className="hero-image"><img src="/shashank_profile.jpg" alt="Shashank M Kodiya" /></div>
      </div>
    </section>
  );
}
