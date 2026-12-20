import { useCallback, useEffect, useRef, useState } from 'react'

export function useCarousel(totalItems) {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleScroll = useCallback(() => {
    const track = trackRef.current
    if (!track || totalItems === 0) return

    const firstCard = track.firstElementChild
    if (!firstCard) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const step = firstCard.getBoundingClientRect().width + gap
    if (step <= 0) return

    const index = Math.round(track.scrollLeft / step)
    setActiveIndex(Math.min(Math.max(index, 0), totalItems - 1))
  }, [totalItems])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    track.addEventListener('scroll', handleScroll, { passive: true })
    return () => track.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const scrollToIndex = useCallback((index) => {
    const track = trackRef.current
    if (!track) return

    const targetCard = track.children[index]
    if (!targetCard) return

    track.scrollTo({
      left: targetCard.offsetLeft - track.offsetLeft,
      behavior: 'smooth',
    })
  }, [])

  const scrollByDirection = useCallback(
    (direction) => {
      const nextIndex = Math.min(
        Math.max(activeIndex + direction, 0),
        totalItems - 1
      )
      scrollToIndex(nextIndex)
    },
    [activeIndex, totalItems, scrollToIndex]
  )

  return {
    trackRef,
    activeIndex,
    scrollToIndex,
    scrollByDirection,
  }
}
