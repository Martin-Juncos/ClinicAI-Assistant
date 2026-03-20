import { useEffect, useRef, useState } from "react";

import {
  askChatQuestion,
  getChatSessionMessages,
} from "../../services/chatService";
import { getOrCreateSessionId } from "../../utils/session";

export function useChatSession() {
  const sessionIdRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [isAsking, setIsAsking] = useState(false);
  const [error, setError] = useState("");

  if (!sessionIdRef.current && typeof window !== "undefined") {
    sessionIdRef.current = getOrCreateSessionId();
  }

  useEffect(() => {
    async function loadHistory() {
      try {
        const payload = await getChatSessionMessages(sessionIdRef.current);
        setMessages(payload.messages ?? []);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsBootstrapping(false);
      }
    }

    loadHistory();
  }, []);

  async function submitQuestion(question) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isAsking) {
      return;
    }

    const tempUserMessage = {
      id: `temp-user-${Date.now()}`,
      role: "user",
      content: trimmedQuestion,
      createdAt: new Date().toISOString(),
      sources: [],
      fallbackUsed: false,
    };

    setError("");
    setMessages((currentMessages) => [...currentMessages, tempUserMessage]);
    setIsAsking(true);

    try {
      const payload = await askChatQuestion({
        sessionId: sessionIdRef.current,
        question: trimmedQuestion,
        clientContext: {
          surface: "web-chat",
        },
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: `temp-assistant-${Date.now()}`,
          role: "assistant",
          content: payload.answer,
          createdAt: new Date().toISOString(),
          sources: payload.sources ?? [],
          fallbackUsed: payload.fallbackUsed,
        },
      ]);
    } catch (requestError) {
      setError(requestError.message);
      setMessages((currentMessages) =>
        currentMessages.filter((message) => message.id !== tempUserMessage.id),
      );
    } finally {
      setIsAsking(false);
    }
  }

  return {
    sessionId: sessionIdRef.current,
    messages,
    isBootstrapping,
    isAsking,
    error,
    submitQuestion,
    clearError: () => setError(""),
  };
}
