'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
}

function useShown<T extends Element>() {
  const ref = useRef<T>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setShown(true)
        observer.disconnect()
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return { ref, shown }
}

export default function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const { ref, shown } = useShown<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  )
}

export function RevealList({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { ref, shown } = useShown<HTMLOListElement>()

  return (
    <ol ref={ref} className={`stagger ${shown ? 'is-in' : ''} ${className}`}>
      {children}
    </ol>
  )
}
