import {
  FiCpu,
  FiLayers,
  FiServer,
  FiShield,
} from "react-icons/fi";
import "./About.css";

const architectureItems = [
  {
    id: 1,
    title: "FastAPI Backend",
    description:
      "A modular backend with authentication, conversations, messages, AI services and document retrieval.",
    icon: FiServer,
  },
  {
    id: 2,
    title: "React Frontend",
    description:
      "A responsive interface designed for chat, dashboards, document management and user workflows.",
    icon: FiLayers,
  },
  {
    id: 3,
    title: "Local AI Engine",
    description:
      "Ollama powers private local inference using llama3.2:3b and embedding generation.",
    icon: FiCpu,
  },
  {
    id: 4,
    title: "Secure Architecture",
    description:
      "JWT authentication, protected routes and modular services keep the platform structured and secure.",
    icon: FiShield,
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-content">
        <p className="section-label">About the platform</p>

        <h2>
          Built as a complete
          <span> enterprise AI system</span>
        </h2>

        <p className="about-description">
          IntelliBot AI is more than a chatbot. It combines local language
          models, secure APIs, conversational memory, document intelligence
          and real-time streaming inside one production-style architecture.
        </p>

        <div className="about-stats">
          <div>
            <strong>100%</strong>
            <span>Local AI support</span>
          </div>

          <div>
            <strong>6+</strong>
            <span>Core AI capabilities</span>
          </div>

          <div>
            <strong>24/7</strong>
            <span>Assistant availability</span>
          </div>
        </div>
      </div>

      <div className="architecture-grid">
        {architectureItems.map((item) => {
          const Icon = item.icon;

          return (
            <article className="architecture-card" key={item.id}>
              <div className="architecture-icon">
                <Icon />
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default About;