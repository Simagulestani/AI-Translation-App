function TranslateForm({
  LANGUAGES,
  sourceLanguage,
  targetLanguage,
  onSelectSourceLanguage,
  onSelectTargetLanguage,
  sourceText,
  onChangeSourceText,
  isLoading,
  error,
  onTranslate,
}) {
  return (
    <div className="translate-form">
      <div className="form-section">
        <label className="section-label" htmlFor="source-text">
          Text to translate
        </label>
        <textarea
          id="source-text"
          className="text-input"
          placeholder="Enter text here..."
          value={sourceText}
          onChange={(e) => onChangeSourceText(e.target.value)}
          rows={4}
        />
      </div>

      <div className="form-section">
        <label className="section-label">Translate from</label>
        <div className="language-options">
          {LANGUAGES.map((lang) => (
            <label
              key={lang.code}
              className={`language-option ${sourceLanguage === lang.code ? 'active' : ''}`}
            >
              <input
                type="radio"
                name="source-language"
                value={lang.code}
                checked={sourceLanguage === lang.code}
                onChange={() => onSelectSourceLanguage(lang.code)}
              />
              <span className="flag">{lang.flag}</span>
              <span className="lang-label">{lang.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="form-section">
        <label className="section-label">Translate to</label>
        <div className="language-options">
          {LANGUAGES.map((lang) => (
            <label
              key={lang.code}
              className={`language-option ${targetLanguage === lang.code ? 'active' : ''}`}
            >
              <input
                type="radio"
                name="target-language"
                value={lang.code}
                checked={targetLanguage === lang.code}
                onChange={() => onSelectTargetLanguage(lang.code)}
              />
              <span className="flag">{lang.flag}</span>
              <span className="lang-label">{lang.label}</span>
            </label>
          ))}
        </div>
      </div>

      {error && <p className="error-message">{error}</p>}

      <button
        className="translate-btn"
        onClick={onTranslate}
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <span className="spinner" />
            Translating…
          </>
        ) : (
          <>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14" />
              <path d="m5 12 7 7 7-7" />
            </svg>
            Translate
          </>
        )}
      </button>
    </div>
  )
}

export default TranslateForm