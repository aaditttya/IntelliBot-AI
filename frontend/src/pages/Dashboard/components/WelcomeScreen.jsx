import {
  FiMessageSquare,
  FiPlus,
} from "react-icons/fi";

function WelcomeScreen({
  onStartConversation,
}) {
  return (
    <div className="dashboard-welcome">
      <div className="dashboard-welcome-icon">
        <FiMessageSquare />
      </div>

      <p className="dashboard-welcome-label">
        Secure AI workspace
      </p>

      <h2>
        Welcome to your
        <span> intelligent assistant</span>
      </h2>

      <p className="dashboard-welcome-description">
        Start a new conversation, ask questions about your
        documents and access context-aware responses powered
        by IntelliBot AI.
      </p>

      <button
        type="button"
        className="dashboard-start-button"
        onClick={onStartConversation}
      >
        <FiPlus />
        Start new conversation
      </button>
    </div>
  );
}

export default WelcomeScreen;