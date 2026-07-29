import { useState } from "react";
import toast from "react-hot-toast";

import {
  createConversation,
  sendConversationMessage,
} from "../../../api/conversationApi";

function useConversation() {
  const [conversationId, setConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isSending, setIsSending] = useState(false);

  const startNewConversation = () => {
    setConversationId(null);
    setMessages([]);
  };

  const sendMessage = async (messageText) => {
    const cleanedMessage = messageText.trim();

    if (!cleanedMessage || isSending) {
      return;
    }

    const temporaryUserMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: cleanedMessage,
    };

    setMessages((currentMessages) => [
      ...currentMessages,
      temporaryUserMessage,
    ]);

    setIsSending(true);

    try {
      let activeConversationId = conversationId;

      if (!activeConversationId) {
        const newConversation = await createConversation(
          cleanedMessage.slice(0, 40) || "New Conversation",
        );

        activeConversationId = newConversation.id;
        setConversationId(activeConversationId);
      }

      const responseMessages =
        await sendConversationMessage(
          activeConversationId,
          cleanedMessage,
        );

      if (!Array.isArray(responseMessages)) {
        throw new Error(
          "Invalid response received from IntelliBot.",
        );
      }

      const assistantResponse = responseMessages.find(
        (message) => message.role === "assistant",
      );

      if (!assistantResponse?.content) {
        throw new Error(
          "Assistant response was not returned.",
        );
      }

      const assistantMessage = {
        id:
          assistantResponse.id ||
          crypto.randomUUID(),
        role: "assistant",
        content: assistantResponse.content,
        model_name:
          assistantResponse.model_name || null,
        created_at:
          assistantResponse.created_at || null,
      };

      setMessages((currentMessages) => [
        ...currentMessages,
        assistantMessage,
      ]);
    } catch (error) {
      console.error("Conversation error:", error);

      const errorMessage =
        error.response?.data?.detail ||
        error.message ||
        "Unable to get a response from IntelliBot.";

      toast.error(errorMessage);
    } finally {
      setIsSending(false);
    }
  };

  return {
    conversationId,
    messages,
    isSending,
    startNewConversation,
    sendMessage,
  };
}

export default useConversation;