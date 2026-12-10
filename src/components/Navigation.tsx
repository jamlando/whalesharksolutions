'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { trackNavButtonClick } from '@/types/gtm'

export default function Navigation() {
  const handleAuditClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    trackNavButtonClick('Book a free audit', '/#contact')
    if (window.location.pathname === '/') {
      const contact = document.getElementById('contact')
      if (contact) {
        event.preventDefault()
        contact.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/25 bg-transparent">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-6 md:px-8">
        <Link
          href="/"
          aria-label="Whale Shark Solutions"
          className="flex shrink-0 items-center rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#02B3CE]"
        >
          <Image
            src="/images/wSharkWhiteTransparentv1.svg"
            alt=""
            width={356}
            height={182}
            priority
            unoptimized
            className="h-8 w-auto sm:h-9"
          />
        </Link>
        <a
          href="/#contact"
          onClick={handleAuditClick}
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-[10px] bg-[#02B3CE] px-3 text-sm font-semibold text-[#002D40] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#02A3BA] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F99F81] active:scale-[0.98] sm:px-4"
        >
          Book a free audit
        </a>
      </div>
    </nav>
  )
}
