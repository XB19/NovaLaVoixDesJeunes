import { useEffect, useRef } from 'react'

/**
 * Fait apparaître son contenu avec une animation douce
 * quand l'élément entre dans l'écran (effet de défilement).
 * variant : 'up' | 'left' | 'right' | 'zoom'
 */
export default function Reveal({ children, delay = 0, variant = 'up', className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          obs.unobserve(el)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal reveal-${variant} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}
