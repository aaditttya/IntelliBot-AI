import {
  FiDatabase,
  FiFileText,
  FiLock,
  FiMessageSquare,
  FiRadio,
  FiZap,
} from "react-icons/fi";
import "./Features.css";

const features = [
  {
    id: 1,
    title: "Intelligent Chat",
    description:
      "Generate context-aware responses using a locally connected Ollama language model.",
    icon: FiMessageSquare,
  },
  {
    id: 2,
    title: "Conversation Memory",
    description:
      "Maintain recent conversation context to produce more relevant and consistent answers.",
    icon: FiDatabase,
  },
  {
    id: 3,
    title: "Document Intelligence",
    description:
      "Upload PDF and DOCX documents and ask questions using retrieval-augmented generation.",
    icon: FiFileText,
  },
  {
    id: 4,
    title: "Streaming Responses",
    description:
      "Display AI-generated responses progressively for a faster and smoother chat experience.",
    icon: FiRadio,
  },
  {
    id: 5,
    title: "Secure Authentication",
    description:
      "Protect user accounts and API routes using JWT-based authentication and authorization.",
    icon: FiLock,
  },
  {
    id: 6,
    title: "Production Architecture",
    description:
      "Built with modular FastAPI services, React components and scalable provider architecture.",
    icon: FiZap,
  },
];

function Features() {
  return (
    <section className="features-section" id="features">
      <div className="features-heading">
        <p className="section-label">Core capabilities</p>

        <h2>
          Everything needed for a modern
          <span> AI assistant</span>
        </h2>

        <p>
          IntelliBot combines conversational AI, memory, document retrieval,
          security and real-time response streaming in one platform.
        </p>
      </div>

      <div className="features-grid">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article className="feature-card" key={feature.id}>
              <div className="feature-card-icon">
                <Icon />
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Features;