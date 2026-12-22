"use client";
import { useState } from "react";

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState("work");

  const workExperiences = [
    {
      role: "Frontend Developer",
      company: "Freelance / Self-Employed",
      period: "2020 – Present",
      desc: "Building responsive websites, landing pages, and web applications for clients across Nigeria and beyond. Delivered 10+ projects with 100% client satisfaction.",
      tags: ["HTML", "CSS", "JavaScript", "React"],
    },
    {
      role: "Web Designer & Developer",
      company: "Hay-Honourise Studio",
      period: "2021 – Present",
      desc: "Designed and developed portfolio, real estate, news, and law firm websites. Specialized in pixel-perfect UI implementation and performance optimization.",
      tags: ["Next.js", "Tailwind CSS", "UI/UX Design", "SEO"],
    },
    {
      role: "Graphic Designer",
      company: "Freelance",
      period: "2019 – Present",
      desc: "Creating visual content including banners, posters, ID cards, flyers and souvenirs for clients and events.",
      tags: ["Photoshop", "Canva", "CorelDraw"],
    },
  ];

  const educationList = [
    {
      role: "B.Sc. Computer Science",
      company: "University of Ibadan",
      period: "2022 – Present",
      desc: "Pursuing a Bachelor's degree in Computer Science at one of Nigeria's most prestigious universities. Strong foundation in algorithms, data structures, and software engineering.",
      tags: ["CS Fundamentals", "Java", "Python", "Data Structures"],
      isEducation: true,
    },
    {
      role: "Computer Science",
      company: "Federal School Of Statistics",
      period: "2016 – 2018",
      desc: "Completed National Diploma programme with a focus on computer science — covering programming fundamentals, data processing, software applications, and computational problem-solving.",
      tags: ["Programming", "Data Processing", "Software Applications", "Computing"],
      isEducation: true,
    },
  ];

  const displayedItems = activeTab === "work" ? workExperiences : educationList;

  return (
    <section className="experience" id="experience">
      {/* Experience Header matching design */}
      <div className="experience-header srup">
        <div className="experience-title-wrap">
          <div className="section-eyebrow">
            <span className="eyebrow-line" />
            <span className="eyebrow-text">02 EXPERIENCE</span>
          </div>
          <h2 className="built-heading">Where I&apos;ve Built</h2>
        </div>

        {/* Tab Toggle Pill */}
        <div className="exp-tabs-pill" role="tablist" aria-label="Experience type">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "work"}
            className={`exp-tab-btn ${activeTab === "work" ? "active" : ""}`}
            onClick={() => setActiveTab("work")}
          >
            01. Work
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "education"}
            className={`exp-tab-btn ${activeTab === "education" ? "active" : ""}`}
            onClick={() => setActiveTab("education")}
          >
            02. Education
          </button>
        </div>
      </div>

      <div className="timeline srbottom" key={activeTab}>
        {displayedItems.map((item, i) => (
          <div className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`} key={`${item.company}-${i}`}>
            <div className="timeline-dot" />
            <div className="timeline-content">
              {item.isEducation && (
                <span className="edu-badge">🎓 Education</span>
              )}
              <span className="timeline-period">{item.period}</span>
              <h3>{item.role}</h3>
              <h4>{item.company}</h4>
              <p>{item.desc}</p>
              <div className="timeline-tags">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
