import apiClient from "./apiClient";

export const getConversations = async () => {
  const response = await apiClient.get(
    "/conversations",
  );

  return response.data;
};

export const createConversation = async (
  title = "New Conversation",
) => {
  const response = await apiClient.post(
    "/conversations",
    {
      title,
    },
  );

  return response.data;
};

export const getConversationMessages = async (
  conversationId,
) => {
  const response = await apiClient.get(
    `/conversations/${conversationId}/messages`,
  );

  return response.data;
};

export const sendConversationMessage = async (
  conversationId,
  content,
) => {
  const response = await apiClient.post(
    `/conversations/${conversationId}/messages`,
    {
      content,
    },
  );

  return response.data;
};

export const deleteConversation = async (
  conversationId,
) => {
  const response = await apiClient.delete(
    `/conversations/${conversationId}`,
  );

  return response.data;
};