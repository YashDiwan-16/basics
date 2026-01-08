"use client";

import { useState } from "react";
import { chatWithClaude, streamChatWithClaude } from "@/utils/claude-client";

export default function ClaudeChat() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    Array<{ role: "user" | "assistant"; content: string }>
  >([]);
  const [loading, setLoading] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");

  const handleSubmit = async (e: React.FormEvent, useStream: boolean = false) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = { role: "user" as const, content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      if (useStream) {
        setStreaming(true);
        setStreamingContent("");
        let fullContent = "";

        await streamChatWithClaude(
          [...messages, userMessage],
          (chunk) => {
            fullContent += chunk;
            setStreamingContent(fullContent);
          },
          {
            maxTokens: 2048,
            temperature: 0.7,
          }
        );

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: fullContent },
        ]);
        setStreamingContent("");
        setStreaming(false);
      } else {
        const response = await chatWithClaude([...messages, userMessage], {
          maxTokens: 2048,
          temperature: 0.7,
        });

        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: response.content },
        ]);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Error: ${error instanceof Error ? error.message : "Unknown error"}`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto p-4">
      <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <h1 className="text-2xl font-bold text-blue-900 dark:text-blue-100">
          Claude Haiku 4.5 Chat
        </h1>
        <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
          Enabled for all clients • Fast & intelligent responses
        </p>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 dark:text-gray-400 mt-8">
            <p className="text-lg">Start a conversation with Claude!</p>
            <p className="text-sm mt-2">Ask anything - no authentication required.</p>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`p-4 rounded-lg ${
              msg.role === "user"
                ? "bg-blue-500 text-white ml-8"
                : "bg-gray-200 dark:bg-gray-700 mr-8"
            }`}
          >
            <div className="font-semibold mb-1">
              {msg.role === "user" ? "You" : "Claude"}
            </div>
            <div className="whitespace-pre-wrap">{msg.content}</div>
          </div>
        ))}

        {streaming && streamingContent && (
          <div className="p-4 rounded-lg bg-gray-200 dark:bg-gray-700 mr-8">
            <div className="font-semibold mb-1">Claude</div>
            <div className="whitespace-pre-wrap">{streamingContent}</div>
            <div className="animate-pulse mt-2">▊</div>
          </div>
        )}

        {loading && !streaming && (
          <div className="p-4 rounded-lg bg-gray-200 dark:bg-gray-700 mr-8">
            <div className="font-semibold mb-1">Claude</div>
            <div className="animate-pulse">Thinking...</div>
          </div>
        )}
      </div>

      <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-2">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Claude anything..."
            disabled={loading}
            className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Send
          </button>
        </div>
        <button
          type="button"
          onClick={(e) => handleSubmit(e as React.FormEvent, true)}
          disabled={loading || !input.trim()}
          className="w-full px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
        >
          Send with Streaming
        </button>
      </form>
    </div>
  );
}
