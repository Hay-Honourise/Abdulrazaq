"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function HomeSection() {
  const typedRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("typed.js").then(({ default: Typed }) => {
        typedRef.current = new Typed(".multiple-text", {
          strings: ["Frontend Developer", "UI/UX Designer", "App Developer", "Graphic Designer", "Blogger"],
          typeSpeed: 80,
          backSpeed: 60,
          backDelay: 1200,
          loop: true,
        });
      });
    }
    return () => typedRef.current?.destroy();
  }, []);

  return (
    <section className="home" id="home">
      <div className="home-content srup">
        <div className="greeting-line">
          <span className="wave">👋</span>
          <p>Hello, It&apos;s Me</p>
        </div>
        <h1>Abdulrazaq <span>Hameed</span></h1>
        <h3>
          And I&apos;m a <span className="multiple-text" />
        </h3>
        <p className="home-bio">
          A highly skilled and passionate web developer specializing in creating
          dynamic, engaging websites and applications. Based in Nigeria 🇳🇬.
        </p>

        <div className="home-stats">
          <div className="stat">
            <h4>5+</h4>
            <p>Years Exp.</p>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <h4>10+</h4>
            <p>Projects Done</p>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <h4>100%</h4>
            <p>Satisfaction</p>
          </div>
        </div>

        <div className="social-media">
          <a href="https://wa.me/qr/MZEAKVYZRYABE1" target="_blank" rel="noreferrer" className="whatsapp" title="WhatsApp">
            <i className="bx bxl-whatsapp" />
          </a>
          <a href="https://twitter.com/intent/tweet?text=Hello%20Abdulrazaq,%20I%20visited%20your%20portfolio%20website%20and%20would%20like%20to%20connect." target="_blank" rel="noreferrer" className="twitter" title="X (Twitter)">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="https://www.linkedin.com/in/abdulrazaq-hameed" target="_blank" rel="noreferrer" className="linkedin" title="LinkedIn">
            <i className="bx bxl-linkedin" />
          </a>
          <a href="https://m.me/Abdulrazaqhameed" target="_blank" rel="noreferrer" className="facebook" title="Facebook Messenger">
            <i className="bx bxl-facebook" />
          </a>
          <a href="https://www.youtube.com/@Hay-Honourise" target="_blank" rel="noreferrer" className="youtube" title="YouTube">
            <i className="bx bxl-youtube" />
          </a>
          <a href="https://www.instagram.com/direct/t/official_hayhonourise" target="_blank" rel="noreferrer" title="Instagram">
            <i className="bx bxl-instagram-alt" />
          </a>
          <a href="https://github.com/Hay-Honourise" target="_blank" rel="noreferrer" title="GitHub">
            <i className="bx bxl-github" />
          </a>
        </div>

        <div className="home-cta">
          <a href="#contact" className="btn btn-primary" title="Hire me">
            Hire Me <i className="bx bx-right-arrow-alt" />
          </a>
          <a href="/Razaq_s_Resume.pdf" download className="btn btn-outline" target="_blank" title="Download CV">
            Download CV <i className="bx bx-download" />
          </a>
        </div>
      </div>

      <div className="home-img srbottom">
        <div className="img-glow" />
        <div className="img-ring" />
        <Image src="/images/myface.jpg" alt="Abdulrazaq Hameed" width={480} height={480} priority />
      </div>
    </section>
  );
}
