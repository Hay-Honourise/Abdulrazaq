"use client";
import { useState } from "react";

const categories = [
  {
    id: "frontend",
    label: "$ Frontend",
    techs: [
      { name: "HTML5",       icon: "bxl-html5",        color: "#e34f26" },
      { name: "CSS3",        icon: "bxl-css3",         color: "#1572b6" },
      { name: "JavaScript",  icon: "bxl-javascript",   color: "#f7df1e" },
      { name: "React",       icon: "bxl-react",        color: "#61dafb" },
      { name: "Next.js",     icon: "bx-layer",         color: "#00eeff" },
      { name: "TypeScript",  icon: "bxl-typescript",   color: "#3178c6" },
      { name: "Tailwind CSS",icon: "bxl-tailwind-css", color: "#06b6d4" },
    ],
  },
  {
    id: "backend",
    label: "$ Backend & Mobile",
    techs: [
      { name: "Node.js",      icon: "bxl-nodejs",         color: "#339933" },
      { name: "Python",       icon: "bxl-python",         color: "#3776ab" },
      { name: "Java",         icon: "bx-coffee",          color: "#f89820" },
      { name: "PostgreSQL",   icon: "bxs-data",           color: "#336791" },
      { name: "TypeScript",   icon: "bxl-typescript",     color: "#3178c6" },
      { name: "Android Studio",icon: "bxl-android",       color: "#3ddc84" },
      { name: "VS Code",      icon: "bxl-visual-studio",  color: "#007acc" },
    ],
  },
  {
    id: "blockchain",
    label: "$ Blockchain",
    techs: [
      { name: "Solidity",   icon: "bx-cube-alt",      color: "#627eea" },
      { name: "Chainlink",  icon: "bx-link",          color: "#375bd2" },
    ],
  },
  {
    id: "design",
    label: "$ Design & Tools",
    techs: [
      { name: "Figma",      icon: "bxl-figma",   color: "#f24e1e" },
      { name: "Photoshop",  icon: "bxs-image",   color: "#31a8ff" },
      { name: "Canva",      icon: "bxs-brush",   color: "#00c4cc" },
      { name: "Git",        icon: "bxl-git",     color: "#f05032" },
      { name: "GitHub",     icon: "bxl-github",  color: "#e6edf3" },
    ],
  },
];

export default function TechStackSection() {
  const [activeTab, setActiveTab] = useState("frontend");
  const active = categories.find((c) => c.id === activeTab);

  return (
    <section className="techstack" id="techstack">
      {/* Section eyebrow */}
      <div className="section-eyebrow ts-eyebrow srup">
        <span className="eyebrow-line" />
        <span className="eyebrow-text">05 TECH STACK</span>
      </div>
      <h2 className="built-heading ts-main-heading srup">What I Build With</h2>

      {/* Terminal Window */}
      <div className="ts-terminal srbottom">

        {/* Terminal Title Bar */}
        <div className="ts-titlebar">
          <div className="ts-dots">
            <span className="ts-dot ts-dot--yellow" />
            <span className="ts-dot ts-dot--green" />
          </div>
          <span className="ts-titlebar-label">
            <i className="bx bx-terminal" /> toolchain – zsh
          </span>

          {/* Tab Navbar */}
          <nav className="ts-tabs" role="tablist" aria-label="Skill category">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeTab === cat.id}
                className={`ts-tab${activeTab === cat.id ? " ts-tab--active" : ""}`}
                onClick={() => setActiveTab(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </nav>

          <span className="ts-git-badge">
            git:(main) <span className="ts-git-dot">●</span>
          </span>
        </div>

        {/* Terminal Body — Skill Grid */}
        <div className="ts-body" key={activeTab}>
          <p className="ts-prompt">
            <span className="ts-prompt-arrow">❯</span>{" "}
            <span className="ts-prompt-cmd">list</span>{" "}
            <span className="ts-prompt-arg">{active?.id}</span>
            <span className="ts-prompt-cursor">_</span>
          </p>

          <div className="ts-grid">
            {active?.techs.map((tech) => (
              <div className="ts-card" key={tech.name} style={{ "--tech-color": tech.color }}>
                <div className="ts-card-icon-wrap">
                  <i className={`bx ${tech.icon}`} />
                </div>
                <span className="ts-card-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
