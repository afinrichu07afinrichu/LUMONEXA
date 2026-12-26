import { Suspense } from 'react'
import PublixApp from '@/components/pixblix-app'

export default function Home() {
  return <Suspense fallback={<main className="app-shell" aria-label="Loading Publix" />}><PublixApp /></Suspense>
}
