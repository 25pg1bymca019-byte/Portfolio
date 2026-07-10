import React from "react";
import { PROJECTS } from "./PortfolioData";

export default function ProjectsSection() {
  return (
    <section id="projects">
      <h2 className="section-title">
        <span className="num mono">03</span>Projects
      </h2>
      <div className="project-grid">
        {PROJECTS.map((project) => {
          const isFeatured = project.name === "Skill Matrix";
          const isInProgress = project.tag === "In Progress";
          return (
            <div key={project.name} className={`project-card${isFeatured ? " featured" : ""}`}>
              <span className={`p-tag mono${isInProgress ? " in-progress" : ""}`}>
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
