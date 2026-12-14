export default function Logo({ compact = false, inverse = false }) {
  return (
    <span className={`brand ${inverse ? 'brand-inverse' : ''}`} aria-label="La Façon">
      <svg className="brand-mark" viewBox="0 0 44 44" role="img" aria-label="La Façon mark">
        <rect x="1" y="1" width="42" height="42" rx="21" fill="currentColor" />
        <path d="M13 30V14h3.7v12.8H27V30H13Z" fill={inverse ? '#171717' : '#fff'} />
        <path d="M22.7 13.8h8.1v2.9h-8.1z" fill={inverse ? '#171717' : '#fff'} opacity=".92" />
      </svg>
      {!compact && <span className="brand-word">La Façon</span>}
    </span>
  )
}
