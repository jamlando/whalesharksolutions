import React from 'react'
import Image from 'next/image'
import { AUDIT_EMAIL } from '@/lib/audit-mailto'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-transparent px-6 py-10 text-white md:px-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center">
        <Image
          src="/images/wSharkWhiteTransparentv1.svg"
          alt="Whale Shark Solutions"
          width={356}
          height={182}
          unoptimized
          loading="eager"
          className="h-12 w-auto"
        />
        <p className="text-sm text-[#D5E6EC]">© 2026 Whale Shark Solutions</p>
        <a
          href={`mailto:${AUDIT_EMAIL}`}
          className="text-sm font-semibold text-[#02B3CE] underline decoration-[#02B3CE] underline-offset-4"
        >
          {AUDIT_EMAIL}
        </a>
      </div>
    </footer>
  )
}
