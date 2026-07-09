function TranslateForm({
  LANGUAGES,
  selectedLanguage,
  onSelectLanguage,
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
        <label className="section-label">Select language</label>
        <div className="language-options">
          {LANGUAGES.map((lang) => (
            <label
              key={lang.code}
              className={`language-option ${selectedLanguage === lang.code ? 'active' : ''}`}
            >
              <input
                type="radio"
                name="language"
                value={lang.code}
                checked={selectedLanguage === lang.code}
                onChange={() => onSelectLanguage(lang.code)}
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