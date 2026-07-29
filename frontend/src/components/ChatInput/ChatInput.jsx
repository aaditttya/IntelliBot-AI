import { useState } from "react";
import {
  FiPaperclip,
  FiSend,
} from "react-icons/fi";

import "./ChatInput.css";

function ChatInput({
  onSend,
  disabled = false,
}) {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) {
      return;
    }

    onSend(trimmedMessage);
    setMessage("");
  };

  const handleKeyDown = (event) => {
    if (
      event.key === "Enter" &&
      !event.shiftKey
    ) {
      event.preventDefault();
      handleSubmit(event);
    }
  };

  return (
    <form
      className="chat-input-form"
      onSubmit={handleSubmit}
    >
      <div className="chat-input-wrapper">
        <button
          type="button"
          className="chat-attachment-button"
          aria-label="Attach a document"
          disabled={disabled}
        >
          <FiPaperclip />
        </button>

        <textarea
          className="chat-input"
          value={message}
          onChange={(event) =>
            setMessage(event.target.value)
          }
          onKeyDown={handleKeyDown}
          placeholder="Ask IntelliBot anything..."
          rows="1"
          disabled={disabled}
        />

        <button
          type="submit"
          className="chat-send-button"
          aria-label="Send message"
          disabled={
            disabled ||
            !message.trim()
          }
        >
          <FiSend />
        </button>
      </div>

      <p className="chat-input-hint">
        Press Enter to send and Shift + Enter for a new line.
      </p>
    </form>
  );
}

export default ChatInput;