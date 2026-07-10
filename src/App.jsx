import { useState } from 'react'
import Header from './components/Header'
import TranslateForm from './components/TranslateForm'
import ResultView from './components/ResultView'
import './App.css'

const LANGUAGES = [
  { code: 'english', label: 'English', flag: '🇬🇧' },
  { code: 'french', label: 'French', flag: '🇫🇷' },
  { code: 'persian', label: 'Persian', flag: '🇮🇷' },
  { code: 'german', label: 'German', flag: '🇩🇪' },
]

const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || ''

function App() {
  const [sourceLanguage, setSourceLanguage] = useState('english')
  const [targetLanguage, setTargetLanguage] = useState('french')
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
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 8000)

      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        signal: controller.signal,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_KEY}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'PollyGlot',
        },
        body: JSON.stringify({
          model: 'openrouter/free',
          messages: [
            {
              role: 'system',
              content: `You are PollyGlot, an expert translator. Translate the user's text into ${targetLanguage}. Return ONLY the translated text, nothing else. No explanations, no notes, no quotes.`,
            },
            { role: 'user', content: trimmed },
          ],
          temperature: 0.5,
          max_tokens: 500,
        }),
      })

      clearTimeout(timeout)

      if (!res.ok) {
        const errBody = await res.text()
        try {
          const errJson = JSON.parse(errBody)
          throw new Error(errJson.error?.message || errJson.error || 'Unknown error')
        } catch (_) {
          throw new Error('Unknown error')
        }
      }

      const data = await res.json()
      const translationText = data.choices?.[0]?.message?.content
      if (!translationText) throw new Error('Empty response')

      setTranslation(translationText)
      setShowResult(true)
    } catch (err) {
      if (err.name === 'AbortError') {
        setError('Request timed out. Please try again.')
      } else {
        setError(err.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  function handleReset() {
    setSourceText('')
    setTranslation('')
    setError('')
    setShowResult(false)
    setSourceLanguage('english')
    setTargetLanguage('french')
  }

  const sourceLabel = LANGUAGES.find((l) => l.code === sourceLanguage)?.label || ''
  const targetLabel = LANGUAGES.find((l) => l.code === targetLanguage)?.label || ''

  return (
    <div className="app-container">
      <div className="card">
        <Header />
        {!showResult ? (
          <TranslateForm
            LANGUAGES={LANGUAGES}
            sourceLanguage={sourceLanguage}
            targetLanguage={targetLanguage}
            onSelectSourceLanguage={setSourceLanguage}
            onSelectTargetLanguage={setTargetLanguage}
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
            sourceLanguage={sourceLabel}
            targetLanguage={targetLabel}
            onReset={handleReset}
          />
        )}
      </div>
    </div>
  )
}

export default App