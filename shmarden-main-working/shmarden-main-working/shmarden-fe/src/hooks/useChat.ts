import { useState, useCallback } from "react";
import { apiFetch } from "@/lib/api-client";
import type { ChatMessage, ChatResponse } from "@shmarden-utils/types/index";

export function useChat(parcelId?: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (content: string) => {
      setIsLoading(true);
      setError(null);

      const userMessage: ChatMessage = { role: "user", content };
      setMessages((prev) => [...prev, userMessage]);

      try {
        // BUG: This uses the non-streaming endpoint
        // Should use /api/chat/stream for proper SSE streaming
        const response = await apiFetch<ChatResponse>("/api/chat", {
          method: "POST",
          body: JSON.stringify({ message: content, parcelId }),
        });

        const assistantMessage: ChatMessage = {
          role: "assistant",
          content: response.response,
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to send message");
      } finally {
        setIsLoading(false);
      }
    },
    [parcelId],
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
  };
}
