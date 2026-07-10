import { useState } from 'react'
import Header from './components/Header'
import TranslateForm from './components/TranslateForm'
import ResultView from './components/ResultView'
import './App.css'

const LANGUAGES = [
  { code: 'french', label: 'French', flag: '🇫🇷' },
  { code: 'spanish', label: 'Spanish', flag: '🇪🇸' },
  { code: 'japanese', label: 'Japanese', flag: '🇯🇵' },
]

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || ''

function callOpenRouter(text, language, apiKey, model) {
  const systemPrompt = `You are PollyGlot, an expert translator. Translate the user's text into ${language}. Return ONLY the translated text, nothing else. No explanations, no notes, no quotes.`

  return fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
      'HTTP-Referer': window.location.origin,
      'X-Title': 'PollyGlot',
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: text },
      ],
      temperature: 0.5,
      max_tokens: 500,
    }),
  })
}

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('french')
  const [sourceText, setSourceText] = useState('')
  const [translation, setTranslation] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showResult, setShowResult] = useState(false)

  async function handleTranslate() {
    const trimmed = sourceText.trim()
    if (!trimmed) {
      setError('Please enter some text to translate.')
      return
    }
    if (!API_KEY) {
      setError('API key not configured. Set VITE_OPENROUTER_API_KEY in .env')
      return
    }
    setError('')
    setIsLoading(true)
    setShowResult(false)

    try {
      const models = ['openai/gpt-oss-120b:free', 'openrouter/free']
      let translationText = ''
      let lastErr = ''

      for (const model of models) {
        const res = await callOpenRouter(trimmed, selectedLanguage, API_KEY, model)

        if (res.ok) {
          const data = await res.json()
          translationText = data.choices?.[0]?.message?.content
          if (translationText) break
        } else {
          const errBody = await res.text()
          try {
            const errJson = JSON.parse(errBody)
            lastErr = errJson.error?.message || errJson.error || 'Unknown error'
          } catch (_) {
            lastErr = 'Unknown error'
          }
        }
      }

      if (!translationText) throw new Error(lastErr || 'Translation failed')

      setTranslation(translationText)
      setShowResult(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  function handleReset() {
    setSourceText('')
    setTranslation('')
    setError('')
    setShowResult(false)
    setSelectedLanguage('french')
  }

  const languageLabel = LANGUAGES.find((l) => l.code === selectedLanguage)?.label || ''

  return (
    <div className="app-container">
      <div className="card">
        <Header />
        {!showResult ? (
          <TranslateForm
            LANGUAGES={LANGUAGES}
            selectedLanguage={selectedLanguage}
            onSelectLanguage={setSelectedLanguage}
            sourceText={sourceText}
            onChangeSourceText={setSourceText}
            isLoading={isLoading}
            error={error}
            onTranslate={handleTranslate}
          />
        ) : (
          <ResultView
            sourceText={sourceText}
            translation={translation}
            language={languageLabel}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  )
}

export default App