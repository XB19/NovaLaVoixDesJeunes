import { useEffect, useRef, useState } from 'react'

/**
 * Compteur animé : le chiffre monte de 0 jusqu'à `end`
 * quand il devient visible à l'écran.
 */
export default function CountUp({ end, duration = 1800, format, suffix = '' }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        obs.disconnect()
        const start = performance.now()
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 3) // départ rapide, fin douce
          setVal(end * eased)
          if (p < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [end, duration])

  const text = format ? format(val) : `${Math.round(val)}${suffix}`
  return <strong ref={ref}>{text}</strong>
}
