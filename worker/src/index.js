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
      const { text, language } = await request.json()

      if (!text || !language) {
        return new Response(JSON.stringify({ error: 'Missing text or language' }), {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      const systemPrompt = `You are PollyGlot, an expert translator. Translate the user's text into ${language}. Return ONLY the translated text, nothing else. No explanations, no notes, no quotes.`

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${env.OPENROUTER_API_KEY}`,
          'HTTP-Referer': 'https://pollyglot-app.pages.dev',
          'X-Title': 'PollyGlot',
        },
        body: JSON.stringify({
          model: 'openai/gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: text },
          ],
          temperature: 0.5,
          max_tokens: 500,
        }),
      })

      if (!response.ok) {
        const errBody = await response.text()
        console.error('OpenRouter error:', response.status, errBody)
        return new Response(JSON.stringify({ error: 'Translation service error' }), {
          status: 502,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      const data = await response.json()
      const translation = data.choices?.[0]?.message?.content || ''

      return new Response(JSON.stringify({ translation }), {
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
      })
    } catch (err) {
      console.error('Worker error:', err)
      return new Response(JSON.stringify({ error: 'Internal server error' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      })
    }
  },
}