import { useRef } from 'react'

const canTilt = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Card frame with a mouse-driven 3D tilt and a holographic sheen.
export default function TradingCard({ typeKey = 'back', holo = false, className = '', children }) {
  const ref = useRef(null)

  function onMove(e) {
    if (!canTilt()) return
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * 14}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 18}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
    el.dataset.active = 'true'
  }

  function onLeave() {
    const el = ref.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    el.dataset.active = 'false'
  }

  return (
    <div
      ref={ref}
      className={`tcg type-${typeKey} ${holo ? 'is-holo' : ''} ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="tcg__inner">{children}</div>
      <div className="tcg__shine" aria-hidden="true" />
    </div>
  )
}
