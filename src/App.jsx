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

function App() {
  const [selectedLanguage, setSelectedLanguage] = useState('french')
  const [sourceText, setSourceText] = useState('')
  const [translation, setTranslation] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [showResult, setShowResult] = useState(false)

  function handleTranslate() {
    const trimmed = sourceText.trim()
    if (!trimmed) {
      setError('Please enter some text to translate.')
      return
    }
    setError('')
    setIsLoading(true)
    setShowResult(false)

    fetch('/api/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: trimmed,
        language: selectedLanguage,
      }),
    })
      .then((res) => {
        if (!res.ok) throw new Error('Translation failed. Please try again.')
        return res.json()
      })
      .then((data) => {
        setTranslation(data.translation)
        setShowResult(true)
      })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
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