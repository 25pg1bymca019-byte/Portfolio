import React from "react";
import { SECTIONS } from "./PortfolioData";

export default function ScrubberNav({ active, onNavigate }) {
  const activeIndex = SECTIONS.findIndex((s) => s.id === active);

  return (
    <nav className="scrubber" aria-label="Section navigation">
      <span className="playhead-code mono">{SECTIONS[activeIndex]?.code || "00:00:00:00"}</span>
      <div className="scrub-track">
        <div className="scrub-line" />
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            className={`scrub-mark ${active === s.id ? "on" : ""}`}
            onClick={() => onNavigate(s.id)}
          >
            <span className="scrub-dot" />
            <span className="text-label">{s.label}</span>
            <span className="code-label mono">{s.code}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
