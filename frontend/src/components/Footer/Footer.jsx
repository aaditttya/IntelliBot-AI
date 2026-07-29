import {
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import "./Footer.css";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            IntelliBot
            <span>AI</span>
          </a>

          <p>
            A secure, intelligent and production-style AI assistant powered
            by FastAPI, React, Ollama and Retrieval-Augmented Generation.
          </p>
        </div>

        <div className="footer-navigation">
          <h3>Navigation</h3>

          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-technology">
          <h3>Technology</h3>

          <span>FastAPI</span>
          <span>React</span>
          <span>Ollama</span>
          <span>ChromaDB</span>
        </div>

        <div className="footer-social">
          <h3>Connect</h3>

          <div className="footer-social-links">
            <a
              href="#"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <FiGithub />
            </a>

            <a
              href="#"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <FiLinkedin />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Send email"
              title="Email"
            >
              <FiMail />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {currentYear} IntelliBot AI. All rights reserved.
        </p>

        <p>
          Designed and developed as an enterprise AI platform.
        </p>
      </div>
    </footer>
  );
}

export default Footer;