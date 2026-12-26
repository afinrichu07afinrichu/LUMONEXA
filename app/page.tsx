import type { Metadata } from 'next'
import { Suspense } from 'react'
import NeogleApp from '@/components/pixblix-app'

export const metadata: Metadata = {
  title: 'Neogle — Search the digital world',
  description: 'Search the web and explore apps, images, news, videos, places, research and public references with Neogle.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return <Suspense fallback={<main className="app-shell" aria-label="Loading Neogle" />}><NeogleApp /></Suspense>
}
