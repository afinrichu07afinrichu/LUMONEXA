import type { Metadata } from 'next'
import { Suspense } from 'react'
import LumonexaApp from '@/components/pixblix-app'

export const metadata: Metadata = {
  title: 'Lumonexa — Search the digital world',
  description: 'Search the web and explore apps, images, news, videos, places, research and public references with Lumonexa.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return <Suspense fallback={<main className="app-shell" aria-label="Loading Lumonexa" />}><LumonexaApp /></Suspense>
}
