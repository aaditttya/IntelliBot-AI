import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import "./ChatMessage.css";

function ChatMessage({ role, content }) {
  const isUser = role === "user";

  return (
    <div
      className={`chat-message ${
        isUser
          ? "chat-message-user"
          : "chat-message-assistant"
      }`}
    >
      <div className="chat-avatar">
        {isUser ? "U" : "AI"}
      </div>

      <div className="chat-content">
        <div className="chat-role">
          {isUser ? "You" : "IntelliBot AI"}
        </div>

        <div className="chat-text">
          {isUser ? (
            <p>{content}</p>
          ) : (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
            >
              {content || ""}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;