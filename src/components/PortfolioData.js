export const SECTIONS = [
  { id: "hero", label: "OPEN", code: "00:00:00:00" },
  { id: "about", label: "ABOUT", code: "00:00:08:12" },
  { id: "skills", label: "SKILLS", code: "00:00:16:04" },
  { id: "projects", label: "PROJECTS", code: "00:00:24:18" },
  { id: "education", label: "EDU", code: "00:00:32:09" },
  { id: "extras", label: "AWARDS", code: "00:00:38:21" },
  { id: "contact", label: "CONTACT", code: "00:00:44:00" },
];

export const DEV_SKILLS = [
  { group: "Languages", items: ["Python", "PHP", "JavaScript", "Java", "C", "HTML", "CSS"] },
  { group: "Frameworks", items: ["React", "Node.js", "Express"] },
  { group: "Databases", items: ["MySQL", "MongoDB"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "XAMPP", "Render", "Linux", "AWS"] },
];

export const CREATOR_SKILLS = [
  { group: "Edit Suite", items: ["Adobe Premiere Pro", "CapCut Pc & Mobile", "DaVinci Resolve", "LightRoom", "Snapseed", "Picsart", "VN", "Canva",] },
  { group: "Output", items: ["YouTube Long-form", "Reels / Shorts", "Thumbnail Design"] },
  { group: "Craft", items: ["Colour Grading", "Pacing & Cuts", "Motion Graphics", "Story Structure"] },
];

export const PROJECTS = [
  {
    name: "Anganwadi Reporting System",
    tag: "Deployed",
    desc: "Web app replacing manual registers with digital monthly reports; tracks children's details and beneficiaries.",
    tech: ["React", "MongoDB", "Express", "Node.js", "Tailwind CSS"],
  },
  {
    name: "Coin Voyage",
    tag: "Deployed",
    desc: "Real-time crypto dashboard with live API data, search, filtering, and a dynamic React UI.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
  },
  {
    name: "Money Balancer App",
    tag: "Individual",
    desc: "AI-assisted full-stack expense tracker with date-range filtering and spending insights, deployed on Render.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    name: "Online Student Attendance System",
    tag: "Lead Developer",
    desc: "PHP & MySQL web app with role-based login, attendance tracking, and detailed reporting.",
    tech: ["PHP", "MySQL"],
  },
  {
    name: "To-Do List App",
    tag: "Individual",
    desc: "Lightweight task manager with full CRUD operations and a responsive UI.",
    tech: ["JavaScript", "PHP"],
  },
  {
    name: "Skill Matrix",
    tag: "In Progress",
    desc: "MERN-stack platform that analyses a user's existing skills through an interactive assessment, identifies gaps, and auto-generates a fully personalised learning roadmap with curated resources, milestones, and progress tracking.",
    tech: ["React", "Node.js", "Express", "MongoDB", "REST API"],
  },
];

export const EDUCATION = [
  { year: "2025 – 2027", school: "BMS Institute of Technology & Management", detail: "MCA · CGPA 8.70 · Bengaluru" },
  { year: "2022 – 2025", school: "Government First Grade College", detail: "BCA · CGPA 8.70 · Honnavara" },
  { year: "2020 – 2022", school: "Mohan K Shetty Govt PU College", detail: "PUC Science · 74.83% · Honnavara" },
  { year: "2019 – 2020", school: "Karavali High School", detail: "SSLC · 87.20% · Gunavante" },
];
