function Header() {
  return (
    <div className="header">
      <div className="logo">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" rx="14" fill="#4361ee" />
          <text x="24" y="30" textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Poppins">
            P
          </text>
        </svg>
        <div>
          <h1 className="title">PollyGlot</h1>
          <p className="subtitle">Perfect Translation Every Time</p>
        </div>
      </div>
      <div className="world-badge">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#4361ee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      </div>
    </div>
  )
}

export default Header