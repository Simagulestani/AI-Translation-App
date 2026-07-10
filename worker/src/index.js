export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      })
    }

    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json' },
      })
    }

    try {
      const body = await request.json()
      const { text, language, systemPrompt } = body

      if (!text || !language) {
        return new Response(JSON.stringify({ error: 'Missing text or language' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      const apiKey = env.OPENROUTER_API_KEY
      if (!apiKey) {
        return new Response(JSON.stringify({ error: 'API key not configured' }), {
          status: 500,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      const prompt = systemPrompt || `You are PollyGlot, an expert translator. Translate the user's text into ${language}. Return ONLY the translated text, nothing else. No explanations, no notes, no quotes.`

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': 'https://pollyglot-ai-translation-app.pages.dev',
          'X-Title': 'PollyGlot',
        },
        body: JSON.stringify({
          model: 'openai/gpt-oss-120b:free',
          messages: [
            { role: 'system', content: prompt },
            { role: 'user', content: text },
          ],
          temperature: 0.5,
          max_tokens: 500,
        }),
      })

      if (!response.ok) {
        const errBody = await response.text()
        let msg = 'Translation service error'
        try {
          const errJson = JSON.parse(errBody)
          msg = errJson.error?.message || errJson.error || msg
        } catch (_) {}
        return new Response(JSON.stringify({ error: msg }), {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      const data = await response.json()
      const translation = data.choices?.[0]?.message?.content || ''

      if (!translation) {
        return new Response(JSON.stringify({ error: 'Empty response from AI' }), {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      return new Response(JSON.stringify({ translation }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }
  },
}