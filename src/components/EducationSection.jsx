import React from "react";
import { EDUCATION } from "./PortfolioData";

export default function EducationSection() {
  return (
    <section id="education">
      <h2 className="section-title">
        <span className="num mono">04</span>Education
      </h2>
      <div className="edu-list">
        {EDUCATION.map((item) => (
          <div key={item.school} className="edu-item">
            <div className="edu-year">{item.year}</div>
            <div className="edu-school">{item.school}</div>
            <div className="edu-detail">{item.detail}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
