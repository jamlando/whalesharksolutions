import React from 'react'
import Navigation from '@/components/Navigation'
import HomePage from '@/components/marketing/HomePage'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <HomePage />
      </main>
      <Footer />
    </>
  )
}
