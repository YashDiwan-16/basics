import { NextRequest, NextResponse } from "next/server";
import { sendMessageToClaude, streamMessageFromClaude } from "@/lib/claude";

/**
 * POST /api/claude
 * Endpoint for all clients to interact with Claude Haiku 4.5
 * No authentication required - enabled for all clients
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, maxTokens, temperature, systemPrompt, stream = false } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 }
      );
    }

    // Validate message format
    for (const msg of messages) {
      if (!msg.role || !msg.content) {
        return NextResponse.json(
          { error: "Each message must have 'role' and 'content'" },
          { status: 400 }
        );
      }
      if (!["user", "assistant"].includes(msg.role)) {
        return NextResponse.json(
          { error: "Message role must be 'user' or 'assistant'" },
          { status: 400 }
        );
      }
    }

    // Handle streaming responses
    if (stream) {
      const result = await streamMessageFromClaude({
        messages,
        maxTokens,
        temperature,
        systemPrompt,
      });

      if (!result.success || !result.stream) {
        return NextResponse.json(
          { error: result.error || "Failed to initialize stream" },
          { status: 500 }
        );
      }

      // Create a readable stream for the response
      const encoder = new TextEncoder();
      const readable = new ReadableStream({
        async start(controller) {
          try {
            for await (const chunk of result.stream) {
              if (chunk.type === "content_block_delta" && chunk.delta.type === "text_delta") {
                const text = chunk.delta.text;
                controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text })}\n\n`));
              }
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          } catch (error) {
            controller.error(error);
          }
        },
      });

      return new NextResponse(readable, {
        headers: {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        },
      });
    }

    // Handle regular (non-streaming) responses
    const result = await sendMessageToClaude({
      messages,
      maxTokens,
      temperature,
      systemPrompt,
    });

    if (!result.success) {
      return NextResponse.json(
        { error: result.error || "Failed to get response from Claude" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      content: result.content,
      usage: result.usage,
      model: result.model,
    });
  } catch (error) {
    console.error("Error in Claude API route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
