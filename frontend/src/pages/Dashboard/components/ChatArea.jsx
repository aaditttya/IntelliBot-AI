import { useEffect, useRef } from "react";

import ChatMessage from "../../../components/ChatMessage/ChatMessage";

function ChatArea({
  messages,
  isSending,
}) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isSending]);

  return (
    <div className="dashboard-chat-area">
      <div className="dashboard-message-list">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            role={message.role}
            content={message.content}
          />
        ))}

        {isSending && (
          <ChatMessage
            role="assistant"
            content="IntelliBot is thinking..."
          />
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

export default ChatArea;