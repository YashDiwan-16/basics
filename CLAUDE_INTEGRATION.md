# Claude Haiku 4.5 Integration

This Next.js project now includes **Claude Haiku 4.5** integration, enabled for all clients.

## Features

- ✅ Claude Haiku 4.5 API integration via Anthropic SDK
- ✅ Server-side API routes for secure communication
- ✅ Client-side utilities for easy integration
- ✅ Support for both streaming and non-streaming responses
- ✅ Full TypeScript support
- ✅ No authentication required - available to all clients

## Setup

1. **Get your Anthropic API key** from [https://console.anthropic.com/](https://console.anthropic.com/)

2. **Add your API key** to `.env.local`:
   ```bash
   ANTHROPIC_API_KEY=your_api_key_here
   ```

3. **Start the development server**:
   ```bash
   pnpm dev
   ```

## Usage

### Client-Side (React Components)

#### Non-Streaming Request

```typescript
import { chatWithClaude } from "@/utils/claude-client";

const response = await chatWithClaude([
  { role: "user", content: "Hello, Claude!" }
], {
  maxTokens: 1024,
  temperature: 0.7,
  systemPrompt: "You are a helpful assistant."
});

console.log(response.content);
```

#### Streaming Request

```typescript
import { streamChatWithClaude } from "@/utils/claude-client";

await streamChatWithClaude(
  [{ role: "user", content: "Tell me a story" }],
  (chunk) => {
    // Handle each chunk of text as it arrives
    console.log(chunk);
  },
  {
    maxTokens: 2048,
    temperature: 0.8
  }
);
```

### Server-Side (API Routes or Server Components)

```typescript
import { sendMessageToClaude } from "@/lib/claude";

const result = await sendMessageToClaude({
  messages: [
    { role: "user", content: "What's the weather like?" }
  ],
  maxTokens: 1024,
  temperature: 0.5
});

if (result.success) {
  console.log(result.content);
  console.log("Tokens used:", result.usage);
}
```

## API Endpoint

### POST /api/claude

**Request Body:**
```json
{
  "messages": [
    { "role": "user", "content": "Your message here" }
  ],
  "maxTokens": 4096,
  "temperature": 1.0,
  "systemPrompt": "Optional system prompt",
  "stream": false
}
```

**Response (Non-Streaming):**
```json
{
  "content": "Claude's response",
  "usage": {
    "inputTokens": 10,
    "outputTokens": 50
  },
  "model": "claude-haiku-4.5-20250107"
}
```

**Response (Streaming):**
Server-sent events (SSE) with chunks of text.

## Model Information

- **Model**: `claude-haiku-4.5-20250107`
- **Provider**: Anthropic
- **Enabled for**: All clients (no authentication required)
- **Max Tokens**: Configurable (default: 4096)
- **Temperature**: Configurable (default: 1.0)

## Files Created

- `lib/claude.ts` - Server-side Claude integration utilities
- `utils/claude-client.ts` - Client-side utilities
- `app/api/claude/route.ts` - API endpoint for Claude interactions
- `db/index.ts` - MongoDB client configuration
- `.env.local` - Environment variables (add your API key here)

## Next Steps

1. Add your `ANTHROPIC_API_KEY` to `.env.local`
2. Optionally add your `MONGODB_URI` for authentication features
3. Create UI components that use the Claude integration
4. Deploy to production with environment variables configured

## Learn More

- [Anthropic Documentation](https://docs.anthropic.com/)
- [Claude Models](https://docs.anthropic.com/en/docs/models-overview)
- [Next.js Documentation](https://nextjs.org/docs)
