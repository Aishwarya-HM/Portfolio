'use client'

import { useEffect, useRef } from 'react'

/**
 * Applies the `.reveal` → `.visible` transition to child elements with
 * `[data-reveal]` inside `containerRef`. Respects `prefers-reduced-motion`
 * via CSS (the `.reveal` rule is a no-op when motion is reduced).
 */
export function useReveal<T extends HTMLElement>() {
  const containerRef = useRef<T>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const targets = Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (targets.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    targets.forEach((el) => {
      el.classList.add('reveal')
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return containerRef
}
