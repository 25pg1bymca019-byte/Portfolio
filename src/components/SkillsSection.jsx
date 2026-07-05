import React from "react";
import { Code2, Film } from "lucide-react";
import { DEV_SKILLS, CREATOR_SKILLS } from "./PortfolioData";

export default function SkillsSection({ skillTab, onTabChange }) {
  const skills = skillTab === "dev" ? DEV_SKILLS : CREATOR_SKILLS;

  return (
    <section id="skills">
      <h2 className="section-title">
        <span className="num mono">02</span>Skills
      </h2>
      <div className="tab-row">
        <button
          className={`tab-btn ${skillTab === "dev" ? "active dev" : ""}`}
          onClick={() => onTabChange("dev")}
        >
          <Code2 size={13} style={{ verticalAlign: "-2px", marginRight: 6 }} />
          Developer
        </button>
        <button
          className={`tab-btn ${skillTab === "creator" ? "active creator" : ""}`}
          onClick={() => onTabChange("creator")}
        >
          <Film size={13} style={{ verticalAlign: "-2px", marginRight: 6 }} />
          Editor &amp; Creator
        </button>
      </div>
      <div className="skill-groups">
        {skills.map((group) => (
          <div key={group.group}>
            <div className="skill-group-title mono">{group.group}</div>
            <div className="chip-row">
              {group.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
