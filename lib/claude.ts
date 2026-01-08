import Anthropic from "@anthropic-ai/sdk";

// Initialize Anthropic client with Claude Haiku 4.5
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// Claude Haiku 4.5 model configuration
export const CLAUDE_MODEL = "claude-haiku-4.5-20250107";

export interface ClaudeMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ClaudeRequestOptions {
  messages: ClaudeMessage[];
  maxTokens?: number;
  temperature?: number;
  systemPrompt?: string;
}

/**
 * Send a message to Claude Haiku 4.5 and get a response
 * This function is enabled for all clients by default
 */
export async function sendMessageToClaude({
  messages,
  maxTokens = 4096,
  temperature = 1.0,
  systemPrompt,
}: ClaudeRequestOptions) {
  try {
    const response = await anthropic.messages.create({
      model: CLAUDE_MODEL,
      max_tokens: maxTokens,
      temperature,
      ...(systemPrompt && { system: systemPrompt }),
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    return {
      success: true,
      content: response.content[0].type === "text" ? response.content[0].text : "",
      usage: {
        inputTokens: response.usage.input_tokens,
        outputTokens: response.usage.output_tokens,
      },
      model: response.model,
    };
  } catch (error) {
    console.error("Error communicating with Claude:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}

/**
 * Stream responses from Claude Haiku 4.5
 * This function is enabled for all clients by default
 */
export async function streamMessageFromClaude({
  messages,
  maxTokens = 4096,
  temperature = 1.0,
  systemPrompt,
}: ClaudeRequestOptions) {
  try {
    const stream = await anthropic.messages.stream({
      model: CLAUDE_MODEL,
      max_tokens: maxTokens,
      temperature,
      ...(systemPrompt && { system: systemPrompt }),
      messages: messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    return {
      success: true,
      stream,
    };
  } catch (error) {
    console.error("Error streaming from Claude:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
      stream: null,
    };
  }
}

export { anthropic };
