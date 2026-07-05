import React from "react";
import { Phone, Mail, Linkedin, Github, Play } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-wrap">
      <h2 className="section-title" style={{ justifyContent: "center" }}>
        <span className="num mono">06</span>Let's Talk
      </h2>
      <p style={{ color: "var(--text-dim)", maxWidth: 480, margin: "0 auto" }}>
        Open to internships and collaborations — on either side of the timeline.
      </p>
      <div className="contact-links">
        <a className="clink" href="tel:+918050563255">
          <Phone size={14} />+91 80505 63255
        </a>
        <a className="clink" href="mailto:youremail@example.com">
          <Mail size={14} />Email
        </a>
        <a className="clink" href="https://linkedin.com/in/your-handle" target="_blank" rel="noreferrer">
          <Linkedin size={14} />LinkedIn
        </a>
        <a className="clink" href="https://github.com/your-handle" target="_blank" rel="noreferrer">
          <Github size={14} />GitHub
        </a>
      </div>
      <div className="foot-note mono">
        <Play size={10} style={{ verticalAlign: "-1px", marginRight: 6 }} />
        rendered from Bengaluru · frame 00:00:44:00
      </div>
    </section>
  );
}
