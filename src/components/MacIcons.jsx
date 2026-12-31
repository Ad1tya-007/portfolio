export function FolderGlyph({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M4 12.5C4 9.46 6.46 7 9.5 7H24l5.2 5.2c.7.7 1.64 1.1 2.63 1.1H54.5C57.54 13.3 60 15.76 60 18.8V42.5c0 3.04-2.46 5.5-5.5 5.5h-45C6.46 48 4 45.54 4 42.5v-30z"
        fill="#5AC8FA"
      />
      <path
        d="M4 20.2h56V42.5c0 3.04-2.46 5.5-5.5 5.5h-45C6.46 48 4 45.54 4 42.5V20.2z"
        fill="#64D2FF"
      />
      <path d="M4 20.2h56v2.2H4z" fill="rgba(255,255,255,0.28)" />
    </svg>
  )
}

export function DocumentGlyph({ kind = 'text', className = '' }) {
  const accent = kind === 'markdown' ? '#0A84FF' : kind === 'pdf' ? '#FF453A' : kind === 'image' ? '#30D158' : '#8E8E93'
  const label = kind === 'markdown' ? 'MD' : kind === 'pdf' ? 'PDF' : kind === 'image' ? 'IMG' : 'TXT'

  return (
    <svg className={className} viewBox="0 0 48 60" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 2h22l12 12v42a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4z" fill="#F5F5F7" />
      <path d="M30 2v10a4 4 0 0 0 4 4h10L30 2z" fill="#D1D1D6" />
      <rect x="8" y="38" width="32" height="14" rx="2" fill={accent} />
      <text x="24" y="48.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff" fontFamily="-apple-system, BlinkMacSystemFont, sans-serif">
        {label}
      </text>
    </svg>
  )
}

export function FinderDockIcon() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#1B9CFC" />
      <path d="M32 8c8 10 8 38 0 48-8-10-8-38 0-48z" fill="#F5F5F7" />
      <circle cx="24" cy="28" r="3.2" fill="#1D1D1F" />
      <circle cx="40" cy="28" r="3.2" fill="#1D1D1F" />
      <path d="M24 40c3.2 3.4 12.8 3.4 16 0" stroke="#1D1D1F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

export function SafariDockIcon() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#0A84FF" />
      <circle cx="32" cy="32" r="18" fill="#F5F5F7" />
      <circle cx="32" cy="32" r="16" fill="#E8F1FF" />
      <path d="M32 16l4 16-16 4 16-4 4-16z" fill="#FF453A" />
      <path d="M32 48l-4-16 16-4-16 4-4 16z" fill="#F5F5F7" />
    </svg>
  )
}

export function PhotosDockIcon() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#F5F5F7" />
      <circle cx="32" cy="22" r="8" fill="#FF9F0A" />
      <circle cx="42" cy="30" r="8" fill="#FF375F" />
      <circle cx="38" cy="42" r="8" fill="#BF5AF2" />
      <circle cx="26" cy="42" r="8" fill="#0A84FF" />
      <circle cx="22" cy="30" r="8" fill="#30D158" />
      <circle cx="32" cy="32" r="6" fill="#FFD60A" />
    </svg>
  )
}

export function MessagesDockIcon() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#30D158" />
      <path
        d="M18 22c0-4.4 6.3-8 14-8s14 3.6 14 8-6.3 8-14 8c-1.4 0-2.8-.1-4-.4L20 34l2.2-5.2C19.5 27.2 18 24.7 18 22z"
        fill="#fff"
      />
    </svg>
  )
}

export function TerminalDockIcon() {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#1C1C1E" />
      <path d="M16 22l10 10-10 10" stroke="#30D158" strokeWidth="3.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 44h18" stroke="#F5F5F7" strokeWidth="3.4" strokeLinecap="round" />
    </svg>
  )
}

export function TrashDockIcon({ full = false }) {
  return (
    <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#D1D1D6" />
      <path d="M22 20h20l-1.6 26.2A4 4 0 0 1 36.4 50H27.6a4 4 0 0 1-4-3.8L22 20z" fill="#F5F5F7" stroke="#8E8E93" strokeWidth="1.5" />
      <path d="M20 20h24" stroke="#8E8E93" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M27 20v-3a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3" stroke="#8E8E93" strokeWidth="2" fill="none" />
      {full && (
        <>
          <path d="M28 28v14M32 28v14M36 28v14" stroke="#8E8E93" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
