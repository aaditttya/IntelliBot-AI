import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiCpu,
  FiDatabase,
  FiFileText,
  FiMessageSquare,
  FiRadio,
} from "react-icons/fi";
import "./Hero.css";

const aiFeatures = [
  {
    id: 1,
    name: "AI Chat",
    description: "Context-aware conversations",
    icon: FiMessageSquare,
    status: "Active",
  },
  {
    id: 2,
    name: "Memory",
    description: "Conversation history enabled",
    icon: FiDatabase,
    status: "Connected",
  },
  {
    id: 3,
    name: "Knowledge Base",
    description: "Document intelligence ready",
    icon: FiFileText,
    status: "Ready",
  },
  {
    id: 4,
    name: "Streaming",
    description: "Real-time AI responses",
    icon: FiRadio,
    status: "Live",
  },
];

function Hero() {
  return (
    <section className="hero">
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <p className="badge">
          <FiCpu />
          Enterprise AI Assistant
        </p>

        <h1>
          Build Intelligent AI
          <br />
          Assistants with
          <span> IntelliBot AI</span>
        </h1>

        <p className="description">
          A production-ready AI platform powered by FastAPI, React,
          Ollama, RAG, memory, streaming and enterprise-grade
          architecture.
        </p>

        <div className="hero-buttons">
          <button type="button" className="primary-btn">
            Get Started
          </button>

          <button type="button" className="secondary-btn">
            View Demo
          </button>
        </div>

        <div className="hero-trust">
          <div>
            <FiCheckCircle />
            Secure authentication
          </div>

          <div>
            <FiCheckCircle />
            Local AI support
          </div>

          <div>
            <FiCheckCircle />
            Document intelligence
          </div>
        </div>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="ai-dashboard-card">
          <div className="ai-card-header">
            <div>
              <p className="panel-label">System overview</p>
              <h2>IntelliBot AI</h2>
            </div>

            <span className="system-status">
              <span className="status-dot"></span>
              Online
            </span>
          </div>

          <div className="ai-model-box">
            <div className="model-icon">
              <FiCpu />
            </div>

            <div>
              <p className="model-name">llama3.2:3b</p>
              <p className="model-description">
                Local AI model connected through Ollama
              </p>
            </div>
          </div>

          <div className="ai-feature-list">
            {aiFeatures.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <motion.div
                  className="ai-feature-item"
                  key={feature.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.45 + index * 0.12,
                  }}
                >
                  <div className="feature-icon">
                    <Icon />
                  </div>

                  <div className="feature-content">
                    <p className="feature-name">{feature.name}</p>
                    <p className="feature-description">
                      {feature.description}
                    </p>
                  </div>

                  <span className="feature-status">
                    {feature.status}
                  </span>
                </motion.div>
              );
            })}
          </div>

          <div className="ai-card-footer">
            <span>FastAPI backend</span>
            <span>React frontend</span>
            <span>RAG enabled</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;