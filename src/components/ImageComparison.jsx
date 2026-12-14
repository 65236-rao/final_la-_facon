import { useState } from 'react'

export default function ImageComparison({ original, generated }) {
  const [position, setPosition] = useState(50)
  return (
    <div className="comparison">
      <img className="comparison-base" src={original} alt="Original photograph" />
      <div className="comparison-overlay" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <img src={generated} alt="Generated virtual try-on" />
      </div>
      <div className="comparison-line" style={{ left: `${position}%` }}><span>↔</span></div>
      <input className="comparison-range" type="range" min="0" max="100" value={position} aria-label="Before and after comparison" onChange={(e) => setPosition(Number(e.target.value))} />
      <span className="compare-label before">Before</span>
      <span className="compare-label after">After</span>
    </div>
  )
}
