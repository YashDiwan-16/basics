# Next.js + Claude Haiku 4.5 Integration

This is a [Next.js](https://nextjs.org) project with **Claude Haiku 4.5** fully integrated and enabled for all clients.

## 🚀 Features

- ✅ **Claude Haiku 4.5** - Fast, intelligent AI responses
- ✅ **Enabled for All Clients** - No authentication required for Claude API
- ✅ **Streaming & Non-Streaming** - Support for both response modes
- ✅ **Full TypeScript Support** - Type-safe integration
- ✅ **Better Auth** - MongoDB-based authentication system
- ✅ **Modern Stack** - Next.js 16, React 19, Tailwind CSS

## 📋 Quick Start

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env.local` file and add your API keys:

```bash
# Required for Claude integration
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Optional - for authentication features
MONGODB_URI=your_mongodb_connection_string
```

Get your Anthropic API key from: [https://console.anthropic.com/](https://console.anthropic.com/)

### 3. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the Claude chat interface.

## 🧠 Claude Haiku 4.5 Integration

### Client-Side Usage

```typescript
import { chatWithClaude } from "@/utils/claude-client";

// Non-streaming request
const response = await chatWithClaude([
  { role: "user", content: "Hello, Claude!" }
]);

console.log(response.content);
```

```typescript
import { streamChatWithClaude } from "@/utils/claude-client";

// Streaming request
await streamChatWithClaude(
  [{ role: "user", content: "Tell me a story" }],
  (chunk) => console.log(chunk)
);
```

### Server-Side Usage

```typescript
import { sendMessageToClaude } from "@/lib/claude";

const result = await sendMessageToClaude({
  messages: [{ role: "user", content: "Your question" }],
  maxTokens: 1024,
  temperature: 0.7
});
```

### API Endpoint

**POST /api/claude**

```json
{
  "messages": [
    { "role": "user", "content": "Your message" }
  ],
  "maxTokens": 4096,
  "temperature": 1.0,
  "stream": false
}
```

## 📁 Project Structure

```
basics/
├── app/
│   ├── api/
│   │   └── claude/
│   │       └── route.ts          # Claude API endpoint
│   ├── components/
│   │   └── ClaudeChat.tsx        # Example chat component
│   ├── page.tsx                  # Main page with Claude chat
│   └── layout.tsx
├── lib/
│   ├── auth.ts                   # Better-auth configuration
│   └── claude.ts                 # Server-side Claude utilities
├── db/
│   └── index.ts                  # MongoDB client
├── utils/
│   └── claude-client.ts          # Client-side Claude utilities
├── .env.local                    # Environment variables (create this)
└── CLAUDE_INTEGRATION.md         # Detailed integration docs
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.3
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 4
- **AI**: Claude Haiku 4.5 (Anthropic)
- **Auth**: Better-auth with MongoDB
- **Package Manager**: pnpm

## 📖 Documentation

- See [CLAUDE_INTEGRATION.md](./CLAUDE_INTEGRATION.md) for detailed Claude integration docs
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Documentation](https://docs.anthropic.com/)
- [Claude Models Overview](https://docs.anthropic.com/en/docs/models-overview)

## 🔒 Security Notes

- The Claude API endpoint is currently open to all clients
- Store your `ANTHROPIC_API_KEY` in `.env.local` (never commit this file)
- Consider adding rate limiting for production use
- Add authentication if you want to restrict access

## 🚢 Deploy on Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com/new)
3. Add your environment variables in Vercel project settings
4. Deploy!

Remember to add `ANTHROPIC_API_KEY` to your Vercel environment variables.

## 📝 Next Steps

1. ✅ Claude Haiku 4.5 is enabled for all clients
2. Add rate limiting to the `/api/claude` endpoint
3. Implement user authentication if needed
4. Customize the chat UI in `app/components/ClaudeChat.tsx`
5. Deploy to production with environment variables configured
