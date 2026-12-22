import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="about-img-wrap srbottom">
        <div className="about-img-glow" />
        <Image src="/images/myface.jpg" alt="Abdulrazaq Hameed" width={480} height={480} />
      </div>
      <div className="about-content srup">
        <h2 className="heading">
          About <span>Me</span>
        </h2>
        <h3 className="about-role">
          <i className="bx bx-code-curly" /> Frontend Developer & Designer
        </h3>
        <p>
          I&apos;m a Computer Programmer with years of experience building
          beautiful, fast, and user-friendly web solutions. Currently studying
          Computer Science at the <strong>University of Ibadan</strong> — one of
          Nigeria&apos;s most prestigious universities.
        </p>
        <p style={{ marginTop: "1.2rem" }}>
          I specialize in frontend web development, UI/UX design, and mobile
          app development. Passionate about Java, creative problem-solving, and
          delivering pixel-perfect results every time.
        </p>

        <div className="about-highlights">
          <div className="highlight-item">
            <i className="bx bx-map-pin" />
            <span>Ibadan, Nigeria</span>
          </div>
          <div className="highlight-item">
            <i className="bx bx-envelope" />
            <span>abdulrazaqhameed@gmail.com</span>
          </div>
          <div className="highlight-item">
            <i className="bx bx-graduation" />
            <span>B.Sc. Computer Science, UI</span>
          </div>
          <div className="highlight-item">
            <i className="bx bx-briefcase" />
            <span>Open to opportunities</span>
          </div>
        </div>

        <div className="about-cta">
          <a href="#contact" className="btn btn-primary" title="Hire me">
            Hire Me
          </a>
          <a href="#experience" className="btn btn-outline" title="My experience">
            My Journey
          </a>
        </div>
      </div>
    </section>
  );
}
