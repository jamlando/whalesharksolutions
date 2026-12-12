'use client'

import { useEffect, useLayoutEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

type ViewTransitionLike = {
  finished: Promise<void>
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_QUERY).matches
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function startPageTransition(update: () => void | Promise<void>) {
  const doc = document as Document & {
    startViewTransition?: (callback: () => void | Promise<void>) => ViewTransitionLike
  }
  if (typeof doc.startViewTransition !== 'function') return null
  return doc.startViewTransition(update)
}

function sheetNodes() {
  return Array.from(document.querySelectorAll<HTMLElement>('[data-sheet]'))
}

function clearParallax() {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((node) => {
    node.style.transform = ''
  })
}

function layoutSheets() {
  const sheets = sheetNodes()
  const enabled = !prefersReducedMotion() && sheets.length > 0
  document.documentElement.classList.toggle('motion-ready', enabled)
  document.documentElement.classList.toggle('is-scrolled', window.scrollY > 8)

  if (!enabled) {
    sheets.forEach((sheet) => {
      sheet.style.top = ''
    })
    clearParallax()
    return
  }

  const viewportHeight = window.innerHeight
  sheets.forEach((sheet) => {
    const nextTop = sheet.offsetHeight > viewportHeight ? `${viewportHeight - sheet.offsetHeight}px` : '0px'
    if (sheet.style.top !== nextTop) sheet.style.top = nextTop
  })
}

export default function MotionProvider() {
  const router = useRouter()
  const pathname = usePathname()
  const routerRef = useRef(router)
  const pendingRef = useRef<(() => void) | null>(null)
  const navIdRef = useRef(0)

  routerRef.current = router

  useLayoutEffect(() => {
    layoutSheets()
    return () => {
      document.documentElement.classList.remove('motion-ready')
      clearParallax()
    }
  }, [pathname])

  useLayoutEffect(() => {
    const done = pendingRef.current
    pendingRef.current = null
    done?.()
  }, [pathname])

  useEffect(() => {
    const finishIfCurrent = (id: number) => {
      if (navIdRef.current !== id) return
      const done = pendingRef.current
      pendingRef.current = null
      done?.()
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

      const anchor = (event.target as Element | null)?.closest('a')
      if (!anchor) return
      if (anchor.target && anchor.target !== '_self') return
      if (anchor.hasAttribute('download')) return

      const rawHref = anchor.getAttribute('href')
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return

      let url: URL
      try {
        url = new URL(anchor.href, window.location.href)
      } catch {
        return
      }
      if (url.origin !== window.location.origin) return

      const reduced = prefersReducedMotion()
      const sameDocument = url.pathname === window.location.pathname

      if (sameDocument && url.hash) {
        const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
        if (!target) return
        event.preventDefault()
        const nextHash = `${url.pathname}${url.search}${url.hash}`
        window.history.pushState(null, '', nextHash)
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
        return
      }

      if (sameDocument) {
        event.preventDefault()
        window.history.pushState(null, '', `${url.pathname}${url.search}`)
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
        return
      }

      event.preventDefault()
      const next = `${url.pathname}${url.search}${url.hash}`
      const go = () => routerRef.current.push(next, { scroll: url.hash ? false : true })

      if (reduced) {
        go()
        return
      }

      const id = navIdRef.current + 1
      navIdRef.current = id
      const transition = startPageTransition(
        () =>
          new Promise<void>((resolve) => {
            pendingRef.current = resolve
            window.setTimeout(() => finishIfCurrent(id), 1500)
            go()
          })
      )

      if (!transition) {
        pendingRef.current = null
        go()
        return
      }

      if (!url.hash) return

      transition.finished
        .then(() => {
          const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        })
        .catch(() => {})
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])

  useEffect(() => {
    const media = window.matchMedia(REDUCED_QUERY)
    let frame = 0

    const paintParallax = () => {
      frame = 0
      document.documentElement.classList.toggle('is-scrolled', window.scrollY > 8)
      if (media.matches || !document.documentElement.classList.contains('motion-ready')) return

      const viewportHeight = window.innerHeight
      const hero = document.querySelector<HTMLElement>('[data-parallax="hero"]')
      const cover = document.querySelector<HTMLElement>('[data-sheet="20"]')
      if (hero && cover) {
        const progress = clamp(1 - cover.getBoundingClientRect().top / viewportHeight, 0, 1)
        hero.style.transform = `translate3d(0, ${(-72 * progress).toFixed(2)}px, 0)`
      }

      const portrait = document.querySelector<HTMLElement>('[data-parallax="portrait"]')
      const mark = document.querySelector<HTMLElement>('[data-parallax="mark"]')
      const founderCover = document.querySelector<HTMLElement>('[data-sheet="40"]')
      if (portrait && founderCover) {
        const rect = portrait.getBoundingClientRect()
        if (rect.bottom < -160 || rect.top > viewportHeight + 160) {
          portrait.style.transform = ''
          if (mark) mark.style.transform = ''
        } else {
          const progress = clamp(1 - founderCover.getBoundingClientRect().top / viewportHeight, 0, 1)
          portrait.style.transform = `translate3d(0, ${((progress - 0.35) * 64).toFixed(2)}px, 0)`
          if (mark) mark.style.transform = `translate3d(0, ${((progress - 0.35) * 28).toFixed(2)}px, 0)`
        }
      }
    }

    const requestPaint = () => {
      if (frame) return
      frame = window.requestAnimationFrame(paintParallax)
    }

    const onResize = () => {
      layoutSheets()
      requestPaint()
    }

    requestPaint()

    const observer = new ResizeObserver(onResize)
    sheetNodes().forEach((sheet) => observer.observe(sheet))

    window.addEventListener('scroll', requestPaint, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    window.visualViewport?.addEventListener('resize', onResize)
    media.addEventListener('change', onResize)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', requestPaint)
      window.removeEventListener('resize', onResize)
      window.visualViewport?.removeEventListener('resize', onResize)
      media.removeEventListener('change', onResize)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [pathname])

  return null
}
