function ResultView({ sourceText, translation, sourceLanguage, targetLanguage, onReset }) {
  return (
    <div className="result-view">
      <div className="result-card original">
        <div className="result-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b7284" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
          </svg>
          <span className="result-label">Original text ({sourceLanguage})</span>
        </div>
        <p className="result-text">{sourceText}</p>
      </div>

      <div className="result-card translated">
        <div className="result-header">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 8l6 6" />
            <path d="M4 14l6-6 2-3" />
            <path d="M2 5h12" />
            <path d="M7 2h1" />
            <path d="M22 5h-6a2 2 0 0 0 0 4h.5a2.5 2.5 0 0 1 0 5H16" />
            <path d="M19 18v3" />
          </svg>
          <span className="result-label">Your translation ({targetLanguage})</span>
        </div>
        <p className="result-text accent">{translation}</p>
      </div>

      <button className="start-over-btn" onClick={onReset}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        Start Over
      </button>
    </div>
  )
}

export default ResultView