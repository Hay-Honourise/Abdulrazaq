export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-text">
        <p>
          Copyright &copy; {year} by{" "}
          <a
            href="https://myportfolio-ten-eosin.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Hay~Honourise
          </a>{" "}
          | All Rights Reserved.
        </p>
      </div>
      <div className="footer-iconTop">
        <a href="#home" title="Back to top">
          <i className="bx bx-up-arrow-alt" />
        </a>
      </div>
    </footer>
  );
}
