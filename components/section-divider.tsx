export function SectionDivider() {
  return (
    <div className="flex items-center justify-center py-4" aria-hidden="true">
      <svg width="300" height="20" viewBox="0 0 300 20" fill="none" className="w-full max-w-xs opacity-30">
        <line x1="0" y1="10" x2="120" y2="10" stroke="#d4a853" strokeWidth="0.5" />
        <circle cx="135" cy="10" r="2" fill="#d4a853" />
        <circle cx="150" cy="10" r="3" fill="#d4a853" />
        <circle cx="165" cy="10" r="2" fill="#d4a853" />
        <line x1="180" y1="10" x2="300" y2="10" stroke="#d4a853" strokeWidth="0.5" />
      </svg>
    </div>
  )
}
