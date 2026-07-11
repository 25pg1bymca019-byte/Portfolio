import React from "react";
import { Award, GraduationCap, Trophy } from "lucide-react";
import { useReveal } from "../hooks/useReveal";

export default function ExtrasSection() {
  const [ref, revealed] = useReveal(0.1);

  return (
    <section id="extras" ref={ref} className={`reveal-section ${revealed ? "revealed" : ""}`}>
      <h2 className="section-title">
        <span className="num mono">05</span>Awards &amp; Certifications
      </h2>
      <div className="extras-grid">
        <div className="extras-card">
          <Trophy size={22} color="var(--creator)" />
          <div>
            <h4>2nd Prize — Code Jam</h4>
            <p>Competitive programming competition.</p>
          </div>
        </div>
        <div className="extras-card">
          <Trophy size={22} color="#f5c842" />
          <div>
            <h4>SruJSShti 2026 — National Hackathon</h4>
            <p>Team Lead · National Level · Mysuru, May 9–10, 2026.</p>
          </div>
        </div>
        <div className="extras-card">
          <GraduationCap size={22} color="var(--dev)" />
          <div>
            <h4>Python (Basic)</h4>
            <p>Certified via HackerRank.</p>
          </div>
        </div>
        <div className="extras-card">
          <GraduationCap size={22} color="var(--dev)" />
          <div>
            <h4>Cloud Computing in AWS</h4>
            <p>Certified via CertoMeter.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
