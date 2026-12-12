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

function startPageTransition(update: () => void | Promise<void>) {
  const doc = document as Document & {
    startViewTransition?: (callback: () => void | Promise<void>) => ViewTransitionLike
  }
  if (typeof doc.startViewTransition !== 'function') return null
  return doc.startViewTransition(update)
}

function syncScrollChrome() {
  document.documentElement.classList.toggle('is-scrolled', window.scrollY > 8)
}

function syncMotionOk() {
  document.documentElement.classList.toggle('motion-ok', !prefersReducedMotion())
}

export default function MotionProvider() {
  const router = useRouter()
  const pathname = usePathname()
  const routerRef = useRef(router)
  const pendingRef = useRef<(() => void) | null>(null)
  const navIdRef = useRef(0)

  routerRef.current = router

  useLayoutEffect(() => {
    syncScrollChrome()
    syncMotionOk()
    return () => {
      document.documentElement.classList.remove('is-scrolled')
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
    const onScroll = () => syncScrollChrome()
    const onMotion = () => syncMotionOk()
    onMotion()
    window.addEventListener('scroll', onScroll, { passive: true })
    media.addEventListener('change', onMotion)
    return () => {
      window.removeEventListener('scroll', onScroll)
      media.removeEventListener('change', onMotion)
      document.documentElement.classList.remove('motion-ok')
    }
  }, [])

  return null
}
