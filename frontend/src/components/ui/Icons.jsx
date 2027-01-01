export function MonitorIcon({ size = 24, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.78}
      viewBox="0 0 100 78"
      fill="none"
      aria-hidden="true"
    >
      <rect x="12" y="4" width="76" height="52" rx="6" fill="currentColor" />
      <rect x="4" y="64" width="92" height="10" rx="3" fill="currentColor" />
    </svg>
  )
}

export function ChevronRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default MonitorIcon
