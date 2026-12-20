import { useEffect, useState } from 'react'

export function useHeroAnimation() {
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (isVisible) return

    const frameId = window.requestAnimationFrame(() => {
      setIsVisible(true)
    })

    return () => window.cancelAnimationFrame(frameId)
  }, [isVisible])

  const imageClass = `transition-transform duration-1000 ease-out ${
    isVisible ? 'scale-100' : 'scale-105'
  }`

  const getFadeUpClass = (delayClass = 'delay-0') =>
    `transition-all duration-700 ease-out ${delayClass} ${
      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
    }`

  return {
    isVisible,
    imageClass,
    getFadeUpClass,
  }
}
