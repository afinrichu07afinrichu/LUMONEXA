import { Suspense } from 'react'
import PublixApp from '@/components/pixblix-app'

export default function SearchPage() {
  return <Suspense fallback={<main className="app-shell" aria-label="Loading search results" />}><PublixApp /></Suspense>
}
