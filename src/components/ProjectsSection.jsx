import React from "react";
import { PROJECTS } from "./PortfolioData";
import { useReveal } from "../hooks/useReveal";

export default function ProjectsSection() {
  const [ref, revealed] = useReveal(0.05);

  return (
    <section id="projects" ref={ref} className={`reveal-section ${revealed ? "revealed" : ""}`}>
      <h2 className="section-title">
        <span className="num mono">03</span>Projects
      </h2>
      <div className="project-grid">
        {PROJECTS.map((project, i) => {
          const isFeatured = project.name === "Skill Matrix";
          const isHackathon = project.tag === "Hackathon";
          return (
            <div
              key={project.name}
              className={`project-card${isFeatured ? " featured" : ""}`}
              style={{ "--card-delay": `${i * 80}ms` }}
            >
              <span className={`p-tag mono${isHackathon ? " hackathon" : ""}`}>
                {project.tag}
              </span>
              <h3>{project.name}</h3>
              <p>{project.desc}</p>
              <div className="tech-row">
                {project.tech.map((tech) => (
                  <span key={tech} className="tech-pill">{tech}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
