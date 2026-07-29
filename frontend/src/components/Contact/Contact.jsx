import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiSend,
} from "react-icons/fi";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        <p className="section-label">Get in touch</p>

        <h2>
          Let&apos;s build something
          <span> intelligent together</span>
        </h2>

        <p>
          IntelliBot AI is designed as a production-style AI assistant
          platform. Use this section to connect, collaborate or discuss the
          project.
        </p>

        <div className="contact-links">
          <a href="mailto:your-email@example.com">
            <FiMail />
            your-email@example.com
          </a>

          <a href="#" aria-label="GitHub profile">
            <FiGithub />
            GitHub
          </a>

          <a href="#" aria-label="LinkedIn profile">
            <FiLinkedin />
            LinkedIn
          </a>
        </div>
      </div>

      <form className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Write your message"
          />
        </div>

        <button type="submit" className="contact-submit-btn">
          <FiSend />
          Send Message
        </button>
      </form>
    </section>
  );
}

export default Contact;