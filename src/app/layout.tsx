import React from 'react'
import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'

const montserrat = Montserrat({ 
  subsets: ['latin'],
  weight: ['200', '300', '400', '500', '600', '700'],
  variable: '--font-montserrat'
})

export const metadata: Metadata = {
  title: 'Whale Shark Solutions',
  description: 'Streamlining workflows and boosting team productivity through expert tool implementation, automation, and comprehensive training programs.',
  openGraph: {
    title: 'Whale Shark Solutions',
    description: 'Streamlining workflows and boosting team productivity through expert tool implementation, automation, and comprehensive training programs.',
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
    title: 'Whale Shark Solutions',
    description: 'Streamlining workflows and boosting team productivity through expert tool implementation, automation, and comprehensive training programs.',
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
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-KZPJ7TS4');
            `,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className={`${montserrat.variable} font-montserrat`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KZPJ7TS4"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        {children}
      </body>
    </html>
  )
}
