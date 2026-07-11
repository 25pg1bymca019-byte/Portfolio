import React from "react";
import { Code2, Film } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export default function AboutSection() {
  const [ref, revealed] = useReveal(0.15);

  return (
    <section id="about" ref={ref} className={`reveal-section ${revealed ? "revealed" : ""}`}>
      <h2 className="section-title">
        <span className="num mono">01</span>About
      </h2>
      <div className="about-grid">
        <div className="about-col dev">
          <span className="tag">
            <Code2 size={14} />The Developer
          </span>
          <p>
            Currently pursuing an MCA at BMS Institute of Technology &amp; Management, following
            a BCA with an 8.70 CGPA. I build full-stack web apps end to end — from
            PHP &amp; MySQL systems to React, Node.js and MongoDB products — with a habit of
            taking projects all the way through deployment.
          </p>
        </div>
        <div className="about-col creator">
          <span className="tag">
            <Film size={14} />The Creator
          </span>
          <p>
            Alongside code, I cut and grade video in Premiere Pro, After Effects and
            DaVinci Resolve, shaping raw footage into YouTube uploads, Reels and Shorts,
            plus the thumbnails that get them opened. Same eye for detail, different timeline.
          </p>
        </div>
      </div>
    </section>
  );
}
