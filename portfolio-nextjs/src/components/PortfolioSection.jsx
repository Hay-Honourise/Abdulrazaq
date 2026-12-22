import Image from "next/image";

const projects = [
  {
    img: "/images/Sulugambari.png",
    category: "Web Design",
    title: "A.B Sulugambari Law Firm",
    desc: "Professional law firm website based in Lagos — clean, modern and authoritative.",
    link: "https://hay-honourise.github.io/sulugambari-/",
    tags: ["HTML", "CSS", "Responsive"],
  },
  {
    img: "/images/Dealrite.jpg",
    category: "Full Stack / Real Estate",
    title: "DealRite Realty Limited",
    desc: "A premier real estate website built with React.js, Tailwind CSS, PostgreSQL, and MySQL.",
    link: "https://deal-rite-limited-kohl.vercel.app/",
    tags: ["React.js", "Tailwind", "PostgreSQL", "MySQL"],
  },
  {
    img: "/images/portfolio3.jpg",
    category: "Web Design",
    title: "Personal Portfolio v1",
    desc: "My very first portfolio website — the starting point of my dev journey.",
    link: "https://hay-honourise.github.io/Abdulrazaq/",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    img: "/images/UI.jpg",
    category: "Frontend Dev",
    title: "UI ID-Card Management",
    desc: "University of Ibadan Identification Card Management Service frontend.",
    link: "https://hay-honourise.github.io/ui/",
    tags: ["HTML", "CSS", "JS"],
  },
  {
    img: "/images/Mp3+.jpg",
    category: "App Development",
    title: "Mp3+ Music Player",
    desc: "Android music player app that plays music offline with a clean, modern UI.",
    link: "",
    tags: ["Java", "Android"],
  },
  {
    img: "/images/Theviralnews.png",
    category: "Web Design",
    title: "The Viral News",
    desc: "Full news website with latest and trending news across the globe.",
    link: "https://hay-honourise.github.io/theviralnews/",
    tags: ["HTML", "CSS", "JS"],
  },
];

export default function PortfolioSection() {
  return (
    <section className="portfolio" id="portfolio">
      <h2 className="heading srup">
        Latest <span>Projects</span>
      </h2>
      <p className="portfolio-sub srbottom">A selection of my recent work.</p>
      <div className="portfolio-container">
        {projects.map((p, i) => (
          <div className="portfolio-box srbottom" key={i}>
            <div className="portfolio-img-wrap">
              <Image
                src={p.img}
                alt={p.title}
                width={600}
                height={400}
                style={{ objectFit: "cover", width: "100%", height: "100%" }}
              />
              <div className="portfolio-overlay">
                <div className="portfolio-overlay-content">
                  <span className="portfolio-category">{p.category}</span>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" title="Visit project" className="portfolio-link">
                      View Project <i className="bx bx-link-external" />
                    </a>
                  )}
                </div>
              </div>
            </div>
            <div className="portfolio-info">
              <h4>{p.title}</h4>
              <div className="portfolio-tags">
                {p.tags.map((tag) => (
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
