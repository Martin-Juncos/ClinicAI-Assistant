import { apiRequest } from "./apiClient";

export function askChatQuestion(payload) {
  return apiRequest("/chat/ask", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getChatSessionMessages(sessionId) {
  return apiRequest(`/chat/sessions/${sessionId}/messages`);
}
