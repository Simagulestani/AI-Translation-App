# PollyGlot – AI Translation App

An AI-powered translation app built with React and Cloudflare Workers. Uses OpenRouter (OpenAI GPT-4o-mini) for accurate translations.

## Features

- Translate text into French, Spanish, or Japanese
- Clean, parrot-themed UI with radio button language selection
- Secure API key management via Cloudflare Workers
- Loading states, error handling, and reset functionality

## Tech Stack

- **Frontend**: React 19 + Vite
- **Backend**: Cloudflare Workers
- **AI**: OpenRouter (OpenAI GPT-4o-mini)
- **Deployment**: Cloudflare Pages + Workers

## Setup

1. Clone the repo
2. Install dependencies: `npm install`
3. Create a Cloudflare Worker with your OpenRouter API key:
   ```
   wrangler secret put OPENROUTER_API_KEY
   ```
4. Deploy the worker: `npm run deploy:worker`
5. Build and deploy frontend: `npm run build && npm run deploy:pages`

## Live Demo

[Deployed URL](https://pollyglot-ai-translation-app.pages.dev)

## License

MIT