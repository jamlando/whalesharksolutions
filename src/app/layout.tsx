import React from 'react'
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import Script from 'next/script'
import Navigation from '@/components/Navigation'
import MotionProvider from '@/components/motion/MotionProvider'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-montserrat'
})

const title = 'AI Agents for Small Businesses | Whale Shark Solutions'
const description =
  'Custom AI agents that take busywork off your team, built on Microsoft 365, Claude, and Grok Bot. Book a free workflow audit.'

export const metadata: Metadata = {
  metadataBase: new URL('https://whalesharksolutions.com'),
  title,
  description,
  openGraph: {
    title,
    description,
    url: 'https://whalesharksolutions.com',
    siteName: 'Whale Shark Solutions',
    images: [
      {
        url: '/images/wsMainDark.png',
        width: 1200,
        height: 630,
        alt: 'Whale Shark Solutions Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/wsMainDark.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} font-montserrat`}>
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-KZPJ7TS4');`}
        </Script>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KZPJ7TS4"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <MotionProvider />
        <Navigation />
        {children}
      </body>
    </html>
  )
}
