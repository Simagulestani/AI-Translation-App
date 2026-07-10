# PollyGlot – AI Translation App

AI-powered translation app built with React, Cloudflare Workers, and OpenRouter (OpenAI GPT).

Translate text into French, Spanish, or Japanese with clean UI and secure API handling.

## Stack

- **Frontend**: React 19 + Vite
- **Backend**: Cloudflare Workers (API proxy)
- **AI**: OpenRouter — `openai/gpt-oss-120b (free)`
- **Deployment**: Cloudflare Pages + Workers

## Local Development

1. Get a free API key at https://openrouter.ai/keys
2. Create `.env` file:
   ```
   VITE_OPENROUTER_API_KEY=sk-or-v1-your-key-here
   ```
3. Run: `npm run dev`
4. Open http://localhost:5173

## Production Deployment

### Worker (API proxy)
```bash
cd worker
wrangler secret put OPENROUTER_API_KEY  # enter your key
wrangler deploy
```

### Pages (frontend)
```bash
npm run build
wrangler pages deploy dist --project-name pollyglot-ai-translation-app
```

Wire the Worker as a Pages Function in Cloudflare Dashboard.

## License

MIT