import type { Metadata } from 'next'
import { Suspense } from 'react'
import LumonexaApp from '@/components/pixblix-app'

export const metadata: Metadata = {
  title: 'Search results',
  robots: { index: false, follow: true },
}

export default function SearchPage() {
  return <Suspense fallback={<main className="app-shell" aria-label="Loading search results" />}><LumonexaApp /></Suspense>
}
