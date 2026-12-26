import Link from 'next/link'

export function PixblixLogo({ compact = false, onClick }: { compact?: boolean; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Publix home" className="brand-mark">
      <svg className={compact ? 'compact-logo' : undefined} viewBox={compact ? '0 0 48 48' : '0 0 250 64'} role="img" aria-label="Publix">
        <defs>
          <linearGradient id="chipGlow" x1="0" x2="1" y1="0" y2="1">
            <stop stopColor="#00F0FF"/><stop offset="1" stopColor="#8B5CF6"/>
          </linearGradient>
        </defs>
        {compact ? <g transform="translate(5 5)"><path d="M12 4h14l9 9v14l-9 9H12l-9-9V13z" fill="none" stroke="url(#chipGlow)" strokeWidth="2.4"/><path d="M13 29V11h9a6 6 0 0 1 0 12h-9" fill="none" stroke="#00F0FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><path d="M18 0v5M18 33v5M0 19h5m28 0h5" stroke="#F59E0B" strokeWidth="2"/></g> : <g>
          <text x="4" y="45" fill="currentColor" fontFamily="Arial,sans-serif" fontSize="37" fontWeight="800" letterSpacing="-2">Publix</text>
          <g transform="translate(166 9)"><rect x="6" y="5" width="45" height="45" rx="11" fill="rgba(0,240,255,.08)" stroke="url(#chipGlow)" strokeWidth="2.5"/><path d="M20 40V15h13a8 8 0 0 1 0 16H20" fill="none" stroke="#00F0FF" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><path d="M28 0v5m0 45v5M0 27h6m45 0h6M9 8l4 4m31 31 4 4m0-39-4 4M13 43l-4 4" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round"/></g>
        </g>}
      </svg>
    </Link>
  )
}