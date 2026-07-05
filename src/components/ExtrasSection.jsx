import React from "react";
import { Award, GraduationCap } from "lucide-react";

export default function ExtrasSection() {
  return (
    <section id="extras">
      <h2 className="section-title">
        <span className="num mono">05</span>Awards &amp; Certifications
      </h2>
      <div className="extras-grid">
        <div className="extras-card">
          <Award size={20} color="var(--creator)" />
          <div>
            <h4>2nd Prize — Code Jam</h4>
            <p>Competitive programming competition.</p>
          </div>
        </div>
        <div className="extras-card">
          <GraduationCap size={20} color="var(--dev)" />
          <div>
            <h4>Python (Basic)</h4>
            <p>Certified via HackerRank.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
